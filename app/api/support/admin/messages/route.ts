
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";

export const runtime = "nodejs";

async function authorizeAdmin() {
  const auth = await createClient();
  const {
    data: { user },
  } = await auth.auth.getUser();

  if (
    !user ||
    user.email?.toLowerCase() !==
      process.env.SUPPORT_ADMIN_EMAIL?.toLowerCase()
  ) {
    return null;
  }

  return user;
}

export async function GET(request: Request) {
  try {
    const user = await authorizeAdmin();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get("conversationId");

    if (!conversationId) {
      return NextResponse.json(
        { error: "Missing conversation ID." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    // Messages reaching the admin inbox are marked delivered.
    const { error: deliveryError } = await supabase
      .from("messages")
      .update({
        delivery_status: "delivered",
        delivered_at: new Date().toISOString(),
      })
      .eq("conversation_id", conversationId)
      .eq("sender_type", "visitor")
      .eq("delivery_status", "sent");

    if (deliveryError) throw deliveryError;

    const { data, error } = await supabase
      .from("messages")
      .select(
        "id, sender_type, message, created_at, delivery_status, delivered_at, read_at, edited_at"
      )
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ messages: data || [] });
  } catch (error) {
    console.error("Admin message loading failed:", error);

    return NextResponse.json(
      { error: "Unable to load messages." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await authorizeAdmin();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { conversationId, message } = await request.json();
    const text = String(message || "").trim();

    if (!conversationId || !text || text.length > 3000) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data: conversation, error: conversationError } =
      await supabase
        .from("conversations")
        .select("id, visitor_name, visitor_email, status")
        .eq("id", conversationId)
        .single();

    if (
      conversationError ||
      !conversation ||
      conversation.status !== "open"
    ) {
      return NextResponse.json(
        { error: "Conversation unavailable." },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_type: "admin",
        message: text,
        delivery_status: "sent",
      })
      .select(
        "id, sender_type, message, created_at, delivery_status, delivered_at, read_at, edited_at"
      )
      .single();

    if (error) throw error;

    const { error: updateError } = await supabase
      .from("conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId);

    if (updateError) throw updateError;

    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      try {
        const emailResponse = await fetch(
          "https://api.resend.com/emails",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: "Trump47 Support <no-reply@mail.officialtrump47.com>",
              to: [conversation.visitor_email],
              subject: "Alex has replied to your Trump47 support conversation",
              text: `Hello ${conversation.visitor_name},

Alex from Trump47 Support has replied to your conversation.

Reply:
${text}

Return to your existing support conversation:
https://officialtrump47.com/support

Please use the same browser and device you used to start the conversation.

Regards,
Alex
Trump47 Support`,
            }),
          }
        );

        if (!emailResponse.ok) {
          console.error(
            "Visitor notification failed:",
            await emailResponse.text()
          );
        }
      } catch (emailError) {
        console.error("Visitor notification error:", emailError);
      }
    } else {
      console.error("RESEND_API_KEY is not configured.");
    }

    return NextResponse.json({ message: data });
  } catch (error) {
    console.error("Admin reply failed:", error);

    return NextResponse.json(
      { error: "Unable to send reply." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await authorizeAdmin();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const conversationId = String(body.conversationId || "");
    const action = String(body.action || "");

    if (!conversationId || action !== "read") {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const messageIds = Array.isArray(body.messageIds)
      ? body.messageIds.filter(
          (id: unknown) => typeof id === "string"
        )
      : [];

    if (messageIds.length === 0) {
      return NextResponse.json(
        { error: "No messages supplied." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase
      .from("messages")
      .update({
        delivery_status: "read",
        read_at: new Date().toISOString(),
      })
      .eq("conversation_id", conversationId)
      .eq("sender_type", "visitor")
      .in("id", messageIds)
      .in("delivery_status", ["sent", "delivered"]);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin message acknowledgement failed:", error);

    return NextResponse.json(
      { error: "Unable to update message status." },
      { status: 500 }
    );
  }
}

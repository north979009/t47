
import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { createAdminClient } from "@/utils/supabase/admin";

export const runtime = "nodejs";

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function authorizeVisitor(
  supabase: ReturnType<typeof createAdminClient>,
  conversationId: string,
  token: string
) {
  const { data: conversation, error } = await supabase
    .from("conversations")
    .select("id, visitor_name, visitor_email, visitor_token_hash, status")
    .eq("id", conversationId)
    .single();

  if (
    error ||
    !conversation ||
    conversation.visitor_token_hash !== hashToken(token)
  ) {
    return null;
  }

  return conversation;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get("conversationId");
    const token = request.headers.get("x-support-token");

    if (!conversationId || !token) {
      return NextResponse.json(
        { error: "Missing conversation credentials." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const conversation = await authorizeVisitor(
      supabase,
      conversationId,
      token
    );

    if (!conversation) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    // Messages reaching the visitor's chat are marked delivered.
    const { error: deliveryError } = await supabase
      .from("messages")
      .update({
        delivery_status: "delivered",
        delivered_at: new Date().toISOString(),
      })
      .eq("conversation_id", conversationId)
      .eq("sender_type", "admin")
      .eq("delivery_status", "sent");

    if (deliveryError) throw deliveryError;

    const { data: messages, error: messagesError } = await supabase
      .from("messages")
      .select(
        "id, sender_type, message, created_at, delivery_status, delivered_at, read_at, edited_at"
      )
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (messagesError) throw messagesError;

    return NextResponse.json({
      status: conversation.status,
      messages: messages || [],
    });
  } catch (error) {
    console.error("Loading support messages failed:", error);

    return NextResponse.json(
      { error: "Unable to load conversation." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversationId = String(body.conversationId || "");
    const message = String(body.message || "").trim();
    const token = request.headers.get("x-support-token");

    if (
      !conversationId ||
      !token ||
      !message ||
      message.length > 3000
    ) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const conversation = await authorizeVisitor(
      supabase,
      conversationId,
      token
    );

    if (!conversation) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_type: "visitor",
        message,
        delivery_status: "sent",
      })
      .select(
        "id, sender_type, message, created_at, delivery_status, delivered_at, read_at, edited_at"
      )
      .single();

    if (error) throw error;

    const { error: updateError } = await supabase
      .from("conversations")
      .update({
        status: "open",
        updated_at: new Date().toISOString(),
      })
      .eq("id", conversationId);

    if (updateError) throw updateError;

    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.SUPPORT_ADMIN_EMAIL;

    if (!resendKey || !adminEmail) {
      console.error("Resend key or admin email is missing.");
    } else {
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
              to: [adminEmail],
              subject: `New support message from ${conversation.visitor_name}`,
              text: `Hello,

${conversation.visitor_name} (${conversation.visitor_email}) has sent a new message.

Message:
${message}

The conversation has been reopened automatically if it was previously closed.

Open your Trump47 admin inbox to reply:
https://officialtrump47.com/support/admin

Trump47 Support`,
            }),
          }
        );

        if (!emailResponse.ok) {
          console.error(
            "Admin notification failed:",
            await emailResponse.text()
          );
        }
      } catch (emailError) {
        console.error("Admin notification error:", emailError);
      }
    }

    return NextResponse.json({
      message: data,
      status: "open",
    });
  } catch (error) {
    console.error("Visitor message failed:", error);

    return NextResponse.json(
      { error: "Unable to send message." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const conversationId = String(body.conversationId || "");
    const token = request.headers.get("x-support-token");
    const action = String(body.action || "");

    if (!conversationId || !token) {
      return NextResponse.json(
        { error: "Missing conversation credentials." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const conversation = await authorizeVisitor(
      supabase,
      conversationId,
      token
    );

    if (!conversation) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    // Mark administrator messages as read by the visitor.
    if (action === "read") {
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

      const { error } = await supabase
        .from("messages")
        .update({
          delivery_status: "read",
          read_at: new Date().toISOString(),
        })
        .eq("conversation_id", conversationId)
        .eq("sender_type", "admin")
        .in("id", messageIds)
        .in("delivery_status", ["sent", "delivered"]);

      if (error) throw error;

      return NextResponse.json({ success: true });
    }

    // Visitors can edit only their own messages.
    if (action === "edit") {
      const messageId = String(body.messageId || "");
      const message = String(body.message || "").trim();

      if (
        !messageId ||
        !message ||
        message.length > 3000
      ) {
        return NextResponse.json(
          { error: "Invalid edit request." },
          { status: 400 }
        );
      }

      const { data, error } = await supabase
        .from("messages")
        .update({
          message,
          edited_at: new Date().toISOString(),
        })
        .eq("id", messageId)
        .eq("conversation_id", conversationId)
        .eq("sender_type", "visitor")
        .select(
          "id, sender_type, message, created_at, delivery_status, delivered_at, read_at, edited_at"
        )
        .single();

      if (error || !data) {
        return NextResponse.json(
          { error: "Unable to edit this message." },
          { status: 404 }
        );
      }

      return NextResponse.json({ message: data });
    }

    return NextResponse.json(
      { error: "Unsupported action." },
      { status: 400 }
    );
  } catch (error) {
    console.error("Visitor message update failed:", error);

    return NextResponse.json(
      { error: "Unable to update message." },
      { status: 500 }
    );
  }
}

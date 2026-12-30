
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

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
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
        const visitorName = String(conversation.visitor_name || "there");
        const safeName = escapeHtml(visitorName);
        const safeMessage = escapeHtml(text).replace(/\n/g, "<br>");

        const emailResponse = await fetch(
          "https://api.resend.com/emails",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: "Trump47 Support <support@mail.officialtrump47.com>",
              reply_to: "support@officialtrump47.com",
              to: [conversation.visitor_email],
              subject:
                "Alex has replied to your Trump47 support conversation",
              text: `Hello ${visitorName},

Alex from Trump47 Support has replied to your conversation.

Reply:
${text}

Return to your existing support conversation:
https://officialtrump47.com/support

Please use the same browser and device you used to start the conversation.

Regards,
Alex
Trump47 Support`,
              html: `
                <!DOCTYPE html>
                <html lang="en">
                  <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Trump47 Support Reply</title>
                  </head>
                  <body style="margin:0;padding:0;background-color:#f5f5f3;font-family:Arial,Helvetica,sans-serif;color:#171717;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f5f3;padding:36px 16px;">
                      <tr>
                        <td align="center">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#ffffff;border-radius:10px;overflow:hidden;">
                            
                            <tr>
                              <td style="background-color:#070735;padding:30px 36px;border-bottom:4px solid #c41220;">
                                <p style="margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:1px;">
                                  TRUMP47
                                </p>
                                <p style="margin:7px 0 0;color:#d7d7e5;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
                                  Customer Support
                                </p>
                              </td>
                            </tr>

                            <tr>
                              <td style="padding:36px;">
                                <p style="margin:0 0 18px;font-size:15px;line-height:1.6;">
                                  Hello ${safeName},
                                </p>

                                <h1 style="margin:0 0 14px;color:#070735;font-size:23px;line-height:1.3;">
                                  We've replied to your conversation.
                                </h1>

                                <p style="margin:0 0 24px;color:#555555;font-size:14px;line-height:1.7;">
                                  Alex from Trump47 Support has sent you a response.
                                </p>

                                <div style="background-color:#f5f5f3;border-left:4px solid #c41220;padding:20px 22px;border-radius:4px;margin-bottom:28px;">
                                  <p style="margin:0 0 10px;color:#777777;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">
                                    Support reply
                                  </p>
                                  <p style="margin:0;color:#222222;font-size:14px;line-height:1.7;overflow-wrap:anywhere;">
                                    ${safeMessage}
                                  </p>
                                </div>

                                <p style="margin:0 0 24px;color:#555555;font-size:14px;line-height:1.7;">
                                  Continue your conversation with our support team using the button below.
                                </p>

                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td align="center" bgcolor="#c41220" style="border-radius:5px;">
                                      <a href="https://officialtrump47.com/support" target="_blank" style="display:inline-block;padding:14px 25px;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.5px;">
                                        RETURN TO SUPPORT
                                      </a>
                                    </td>
                                  </tr>
                                </table>

                                <p style="margin:26px 0 0;color:#777777;font-size:12px;line-height:1.7;">
                                  Please use the same browser and device you used to start your support conversation.
                                </p>

                                <p style="margin:26px 0 0;color:#333333;font-size:14px;line-height:1.7;">
                                  Regards,<br />
                                  <strong>Alex</strong><br />
                                  Trump47 Support
                                </p>
                              </td>
                            </tr>

                            <tr>
                              <td style="background-color:#070735;padding:22px 36px;">
                                <p style="margin:0;color:#ffffff;font-size:12px;font-weight:700;letter-spacing:1px;">
                                  TRUMP47 SUPPORT
                                </p>
                                <p style="margin:8px 0 0;color:#b9b9ce;font-size:11px;line-height:1.6;">
                                  This is an automated notification about your existing support conversation.
                                </p>
                                <p style="margin:8px 0 0;color:#b9b9ce;font-size:11px;">
                                  © ${new Date().getFullYear()} Trump47 LLC
                                </p>
                              </td>
                            </tr>

                          </table>
                        </td>
                      </tr>
                    </table>
                  </body>
                </html>
              `,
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

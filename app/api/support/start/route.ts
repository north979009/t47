import { NextResponse } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const FROM_EMAIL =
  "Trump47 Support <support@mail.officialtrump47.com>";

const SUPPORT_EMAIL = "support@officialtrump47.com";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function emailTemplate(content: string) {
  return `
    <div style="background:#f5f5f3;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;">
        <div style="background:#070735;padding:24px 30px;">
          <div style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:1px;">
            TRUMP<span style="color:#C41220;">47</span>
          </div>
          <div style="color:#ffffff;font-size:12px;margin-top:5px;">
            SUPPORT
          </div>
        </div>

        <div style="padding:30px;color:#222222;font-size:15px;line-height:1.7;">
          ${content}
        </div>

        <div style="padding:20px 30px;border-top:1px solid #eeeeee;color:#777777;font-size:12px;">
          Trump47 Support<br />
          <a href="mailto:${SUPPORT_EMAIL}" style="color:#070735;text-decoration:none;">
            ${SUPPORT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  `;
}

async function sendEmail(
  to: string,
  subject: string,
  html: string
) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || "Failed to send email through Resend."
    );
  }

  return data;
}

function recoveryRequiredResponse() {
  return NextResponse.json(
    {
      success: false,
      requiresRecovery: true,
      message:
        "A support conversation is already associated with this email. Please use the conversation recovery option to retrieve it.",
    },
    { status: 409 }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 }
      );
    }

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.SUPABASE_SECRET_KEY
    ) {
      throw new Error("Supabase environment variables are missing.");
    }

    if (!process.env.SUPPORT_ADMIN_EMAIL) {
      throw new Error("SUPPORT_ADMIN_EMAIL is not configured.");
    }

    // Check whether this email already owns a conversation.
    const { data: existingConversation, error: lookupError } =
      await supabase
        .from("conversations")
        .select("id")
        .eq("visitor_email", email)
        .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    if (existingConversation) {
      return recoveryRequiredResponse();
    }

    // Create a fresh visitor session.
    const token = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const { data: conversation, error: conversationError } =
      await supabase
        .from("conversations")
        .insert({
          visitor_name: name,
          visitor_email: email,
          status: "open",
          visitor_token_hash: tokenHash,
        })
        .select("id")
        .single();

    if (conversationError) {
      // Handles simultaneous requests for the same email.
      if (conversationError.code === "23505") {
        return recoveryRequiredResponse();
      }

      throw conversationError;
    }

    const { error: messageError } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversation.id,
        sender_type: "visitor",
        message,
      });

    if (messageError) {
      await supabase
        .from("conversations")
        .delete()
        .eq("id", conversation.id);

      throw messageError;
    }

    // Notify the support team.
    const adminHtml = emailTemplate(`
      <h2 style="color:#070735;margin-top:0;">New support conversation</h2>

      <p>A visitor has started a new support conversation.</p>

      <p>
        <strong>Name:</strong> ${escapeHtml(name)}<br />
        <strong>Email:</strong> ${escapeHtml(email)}
      </p>

      <div style="background:#f5f5f3;padding:16px;border-left:3px solid #C41220;margin:20px 0;">
        <strong>Initial message</strong>
        <p style="margin-bottom:0;white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>

      <p>Please sign in to the Trump47 support dashboard to respond.</p>
    `);

    // Confirm receipt to the visitor.
    const visitorHtml = emailTemplate(`
      <h2 style="color:#070735;margin-top:0;">We've received your message</h2>

      <p>Hello ${escapeHtml(name)},</p>

      <p>
        Your support conversation has been created successfully.
        Our team has received your message and will respond as soon as possible.
      </p>

      <div style="background:#f5f5f3;padding:16px;border-left:3px solid #C41220;margin:20px 0;">
        <strong>Your message</strong>
        <p style="margin-bottom:0;white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>

      <p>
        You can return to the support page to continue your conversation.
      </p>
    `);

    // Email failures must not invalidate a successfully created conversation.
    const emailResults = await Promise.allSettled([
      sendEmail(
        process.env.SUPPORT_ADMIN_EMAIL,
        `New support conversation from ${name}`,
        adminHtml
      ),
      sendEmail(
        email,
        "We've received your support message",
        visitorHtml
      ),
    ]);

    emailResults.forEach((result) => {
      if (result.status === "rejected") {
        console.error("Support notification email failed:", result.reason);
      }
    });

    return NextResponse.json({
      success: true,
      conversationId: conversation.id,
      token,
    });
  } catch (error) {
    console.error("Support conversation creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to start your support conversation. Please try again.",
      },
      { status: 500 }
    );
  }
}
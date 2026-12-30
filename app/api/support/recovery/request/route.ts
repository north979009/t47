
import { NextResponse } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const SECURITY_EMAIL =
  "Trump47 Security <security@mail.officialtrump47.com>";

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

function securityEmailTemplate(content: string) {
  return `
    <div style="background:#f5f5f3;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;">
        <div style="background:#070735;padding:24px 30px;">
          <div style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:1px;">
            TRUMP<span style="color:#C41220;">47</span>
          </div>
          <div style="color:#ffffff;font-size:12px;margin-top:5px;">
            ACCOUNT SECURITY
          </div>
        </div>

        <div style="padding:30px;color:#222222;font-size:15px;line-height:1.7;">
          ${content}
        </div>

        <div style="padding:20px 30px;border-top:1px solid #eeeeee;color:#777777;font-size:12px;">
          Trump47 Security<br />
          <a href="mailto:${SUPPORT_EMAIL}" style="color:#070735;text-decoration:none;">
            ${SUPPORT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  `;
}

async function sendSecurityEmail(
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
      from: SECURITY_EMAIL,
      to,
      subject,
      html,
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || "Failed to send security email."
    );
  }

  return data;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailPattern.test(email) || email.length > 254) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.SUPABASE_SECRET_KEY ||
      !process.env.RESEND_API_KEY
    ) {
      throw new Error("Required environment variables are missing.");
    }

    const genericResponse = NextResponse.json({
      success: true,
      message:
        "If a conversation exists for this email, recovery instructions will be sent shortly.",
    });

    const { data: conversation, error: lookupError } = await supabase
      .from("conversations")
      .select("id, visitor_name")
      .eq("visitor_email", email)
      .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    // Return the same response whether or not the email exists.
    if (!conversation) {
      return genericResponse;
    }

    // Generate a secure, one-time recovery token.
    const recoveryToken = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(recoveryToken)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + 15 * 60 * 1000
    ).toISOString();

    // Invalidate previous unused recovery links for this conversation.
    const { error: invalidateError } = await supabase
      .from("conversation_recovery_tokens")
      .update({ used_at: new Date().toISOString() })
      .eq("conversation_id", conversation.id)
      .is("used_at", null);

    if (invalidateError) {
      throw invalidateError;
    }

    // Store only the token hash.
    const { error: insertError } = await supabase
      .from("conversation_recovery_tokens")
      .insert({
        conversation_id: conversation.id,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

    if (insertError) {
      throw insertError;
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!baseUrl) {
      throw new Error("NEXT_PUBLIC_SITE_URL is not configured.");
    }

    // Correct recovery destination: the recovery handler is on /support.
    const recoveryUrl = new URL("/support", baseUrl);

    recoveryUrl.searchParams.set("token", recoveryToken);

    const safeName = escapeHtml(conversation.visitor_name || "there");

    const html = securityEmailTemplate(`
      <h2 style="color:#070735;margin-top:0;">Recover your support conversation</h2>

      <p>Hello ${safeName},</p>

      <p>
        We received a request to retrieve your existing Trump47 support
        conversation.
      </p>

      <p>
        Use the secure link below to verify your email and restore access.
      </p>

      <p style="margin:28px 0;">
        <a
          href="${escapeHtml(recoveryUrl.toString())}"
          style="display:inline-block;background:#C41220;color:#ffffff;text-decoration:none;padding:13px 22px;border-radius:5px;font-weight:700;"
        >
          Retrieve conversation
        </a>
      </p>

      <p>
        This link expires in <strong>15 minutes</strong> and can only be
        used once.
      </p>

      <p>
        If you did not request this link, you can safely ignore this email.
      </p>
    `);

    await sendSecurityEmail(
      email,
      "Your Trump47 support conversation recovery link",
      html
    );

    return genericResponse;
  } catch (error) {
    console.error("Conversation recovery request error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to process your recovery request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

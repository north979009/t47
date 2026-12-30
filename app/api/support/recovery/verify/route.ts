import { NextResponse } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const token =
      typeof body.token === "string" ? body.token.trim() : "";

    if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        {
          success: false,
          message: "This recovery link is invalid or has expired.",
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

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const { data: recoveryRecord, error: lookupError } = await supabase
      .from("conversation_recovery_tokens")
      .select("id, conversation_id, expires_at, used_at")
      .eq("token_hash", tokenHash)
      .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    if (!recoveryRecord) {
      return NextResponse.json(
        {
          success: false,
          message: "This recovery link is invalid or has expired.",
        },
        { status: 400 }
      );
    }

    if (
      recoveryRecord.used_at ||
      new Date(recoveryRecord.expires_at).getTime() <= Date.now()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "This recovery link is invalid or has expired.",
        },
        { status: 400 }
      );
    }

    // Atomically mark the recovery link as used.
    // The used_at IS NULL condition prevents a link being reused.
    const { data: consumedToken, error: consumeError } = await supabase
      .from("conversation_recovery_tokens")
      .update({ used_at: new Date().toISOString() })
      .eq("id", recoveryRecord.id)
      .is("used_at", null)
      .gt("expires_at", new Date().toISOString())
      .select("id")
      .maybeSingle();

    if (consumeError) {
      throw consumeError;
    }

    if (!consumedToken) {
      return NextResponse.json(
        {
          success: false,
          message: "This recovery link is invalid or has expired.",
        },
        { status: 400 }
      );
    }

    const { data: conversation, error: conversationError } =
      await supabase
        .from("conversations")
        .select("id, visitor_email, status")
        .eq("id", recoveryRecord.conversation_id)
        .maybeSingle();

    if (conversationError) {
      throw conversationError;
    }

    if (!conversation) {
      return NextResponse.json(
        {
          success: false,
          message: "The support conversation could not be found.",
        },
        { status: 404 }
      );
    }

    // Issue a fresh one-hour visitor session.
    const sessionToken = randomBytes(32).toString("hex");

    const sessionTokenHash = createHash("sha256")
      .update(sessionToken)
      .digest("hex");

    const { error: sessionError } = await supabase
      .from("conversations")
      .update({
        visitor_token_hash: sessionTokenHash,
      })
      .eq("id", conversation.id);

    if (sessionError) {
      throw sessionError;
    }

    return NextResponse.json({
      success: true,
      conversationId: conversation.id,
      token: sessionToken,
      email: conversation.visitor_email,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    });
  } catch (error) {
    console.error("Conversation recovery verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify this recovery link. Please try again.",
      },
      { status: 500 }
    );
  }
}
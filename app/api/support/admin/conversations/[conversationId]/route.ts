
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
    return false;
  }

  return true;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    if (!(await authorizeAdmin())) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { conversationId } = await params;
    const supabase = createAdminClient();

    const { data: conversation, error } = await supabase
      .from("conversations")
      .update({
        status: "closed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", conversationId)
      .eq("status", "open")
      .select("id, status, updated_at")
      .single();

    if (error || !conversation) {
      return NextResponse.json(
        { error: "Conversation not found or already closed." },
        { status: 404 }
      );
    }

    return NextResponse.json({ conversation });
  } catch (error) {
    console.error("Closing conversation failed:", error);

    return NextResponse.json(
      { error: "Unable to close conversation." },
      { status: 500 }
    );
  }
}

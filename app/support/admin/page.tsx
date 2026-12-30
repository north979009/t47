
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

type Conversation = {
  id: string;
  visitor_name: string;
  visitor_email: string;
  status: "open" | "closed";
  created_at: string;
  updated_at: string;
};

type Message = {
  id: string;
  sender_type: "visitor" | "admin";
  message: string;
  created_at: string;
};

export default function AdminSupportPage() {
  const router = useRouter();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);
  const [error, setError] = useState("");

  const loadConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/support/admin/conversations", {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.replace("/support/admin/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to load conversations.");
        return;
      }

      setConversations(data.conversations || []);
    } catch {
      setError("Unable to connect to the support inbox.");
    }
  }, [router]);

  const loadMessages = useCallback(async (conversationId: string) => {
    try {
      const response = await fetch(
        `/api/support/admin/messages?conversationId=${encodeURIComponent(conversationId)}`,
        { cache: "no-store" }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to load messages.");
        return;
      }

      setMessages((current) => {
        const unique = new Map<string, Message>();

        for (const item of [...current, ...(data.messages || [])]) {
          unique.set(item.id, item);
        }

        return Array.from(unique.values()).sort(
          (a, b) =>
            new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime()
        );
      });
    } catch {
      setError("Unable to load conversation messages.");
    }
  }, []);

  useEffect(() => {
    loadConversations().finally(() => setLoading(false));

    const interval = window.setInterval(loadConversations, 5000);
    return () => window.clearInterval(interval);
  }, [loadConversations]);

  useEffect(() => {
    if (!selected) {
      setMessages([]);
      return;
    }

    setMessages([]);
    loadMessages(selected);

    const interval = window.setInterval(() => {
      loadMessages(selected);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [selected, loadMessages]);

  async function sendReply(event: React.FormEvent) {
    event.preventDefault();

    if (!reply.trim() || sending || !selected) return;

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/support/admin/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: selected,
          message: reply.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send reply.");
      }

      setMessages((current) => {
        if (current.some((item) => item.id === data.message.id)) {
          return current;
        }

        return [...current, data.message];
      });

      setReply("");
      await loadConversations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSending(false);
    }
  }

  async function closeConversation() {
    if (!selected || closing) return;

    const confirmed = window.confirm(
      "Are you sure you want to close this conversation? The visitor will no longer be able to send messages."
    );

    if (!confirmed) return;

    setClosing(true);
    setError("");

    try {
      const response = await fetch(
        `/api/support/admin/conversations/${selected}`,
        { method: "PATCH" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to close conversation.");
      }

      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === selected
            ? {
                ...conversation,
                status: "closed",
                updated_at: data.conversation.updated_at,
              }
            : conversation
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setClosing(false);
    }
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/support/admin/login");
    router.refresh();
  }

  const activeConversation = conversations.find(
    (conversation) => conversation.id === selected
  );

  const openCount = conversations.filter(
    (conversation) => conversation.status === "open"
  ).length;

  const closedCount = conversations.length - openCount;

  return (
    <main className="min-h-screen bg-[#070735] text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C41220]">
            Trump47
          </p>
          <h1 className="mt-1 text-xl font-semibold">Support Inbox</h1>
          <p className="mt-1 text-xs text-white/40">
            Manage visitor conversations
          </p>
        </div>

        <button
          onClick={signOut}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10"
        >
          Sign out
        </button>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 p-5 lg:grid-cols-[360px_1fr]">
        <section className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          <div className="border-b border-white/10 p-4">
            <h2 className="font-semibold">Conversations</h2>

            <div className="mt-3 flex gap-4 text-xs">
              <span className="text-green-400">{openCount} open</span>
              <span className="text-white/40">{closedCount} closed</span>
              <span className="text-white/40">
                {conversations.length} total
              </span>
            </div>
          </div>

          <div className="max-h-[75vh] overflow-y-auto">
            {loading ? (
              <p className="p-5 text-sm text-white/50">
                Loading inbox...
              </p>
            ) : conversations.length === 0 ? (
              <p className="p-5 text-sm text-white/50">
                No conversations yet.
              </p>
            ) : (
              conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => {
                    setSelected(conversation.id);
                    setError("");
                  }}
                  className={`w-full border-b border-white/5 p-4 text-left transition hover:bg-white/[0.06] ${
                    selected === conversation.id ? "bg-white/10" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">
                      {conversation.visitor_name}
                    </p>

                    <span
                      className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-wider ${
                        conversation.status === "open"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-white/10 text-white/40"
                      }`}
                    >
                      {conversation.status}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs text-white/50">
                    {conversation.visitor_email}
                  </p>

                  <p className="mt-2 text-[11px] text-white/40">
                    {new Date(conversation.updated_at).toLocaleString()}
                  </p>
                </button>
              ))
            )}
          </div>
        </section>

        <section className="flex min-h-[600px] flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          {!selected ? (
            <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-white/40">
              Select a conversation to view messages.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
                <div>
                  <h2 className="font-semibold">
                    {activeConversation?.visitor_name || "Conversation"}
                  </h2>

                  <p className="mt-1 text-sm text-white/50">
                    {activeConversation?.visitor_email}
                  </p>
                </div>

                {activeConversation?.status === "open" ? (
                  <button
                    onClick={closeConversation}
                    disabled={closing}
                    className="rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {closing ? "Closing..." : "Close conversation"}
                  </button>
                ) : (
                  <span className="rounded-full bg-white/10 px-3 py-2 text-xs text-white/50">
                    Conversation closed
                  </span>
                )}
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {messages.length === 0 ? (
                  <p className="text-sm text-white/40">
                    Loading messages...
                  </p>
                ) : (
                  messages.map((item) => (
                    <div
                      key={item.id}
                      className={`flex ${
                        item.sender_type === "admin"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          item.sender_type === "admin"
                            ? "rounded-br-sm bg-[#C41220]"
                            : "rounded-bl-sm bg-white/10"
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words text-sm">
                          {item.message}
                        </p>

                        <p className="mt-2 text-[10px] text-white/50">
                          {new Date(item.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {activeConversation?.status === "open" ? (
                <form
                  onSubmit={sendReply}
                  className="flex gap-2 border-t border-white/10 p-4"
                >
                  <input
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    maxLength={3000}
                    placeholder="Write a reply..."
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C41220]"
                  />

                  <button
                    disabled={sending || !reply.trim()}
                    className="rounded-lg bg-[#C41220] px-5 font-semibold disabled:opacity-50"
                  >
                    {sending ? "..." : "Send"}
                  </button>
                </form>
              ) : (
                <p className="border-t border-white/10 p-4 text-sm text-white/40">
                  This conversation is closed. Visitors can no longer send
                  messages.
                </p>
              )}
            </>
          )}
        </section>

        {error && (
          <p className="text-sm text-red-400 lg:col-span-2">{error}</p>
        )}
      </div>
    </main>
  );
}


"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  sender_type: "visitor" | "admin";
  message: string;
  created_at: string;
  delivery_status: "sent" | "delivered" | "read";
  delivered_at?: string | null;
  read_at?: string | null;
  edited_at?: string | null;
};

type Session = {
  conversationId: string;
  token: string;
  expiresAt: number;
  email: string;
};

type PageMode = "new" | "recover";

const STORAGE_KEY = "trump47_support_session";
const SESSION_DURATION = 60 * 60 * 1000;

export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);
  const [mode, setMode] = useState<PageMode>("new");
  const [recovering, setRecovering] = useState(false);

  const [conversationId, setConversationId] = useState("");
  const [token, setToken] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState("");
  const [editingText, setEditingText] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const acknowledgedRef = useRef<Set<string>>(new Set());

  const clearSession = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setConversationId("");
    setToken("");
    setMessages([]);
    setEditingId("");
    setEditingText("");
    acknowledgedRef.current.clear();
  }, []);

  const acknowledgeRead = useCallback(
    async (messageId: string) => {
      if (!conversationId || !token) return;
      if (acknowledgedRef.current.has(messageId)) return;

      acknowledgedRef.current.add(messageId);

      try {
        const response = await fetch("/api/support/messages", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "x-support-token": token,
          },
          body: JSON.stringify({
            conversationId,
            action: "read",
            messageIds: [messageId],
          }),
        });

        if (!response.ok) {
          acknowledgedRef.current.delete(messageId);
          return;
        }

        setMessages((current) =>
          current.map((item) =>
            item.id === messageId
              ? {
                  ...item,
                  delivery_status: "read",
                  read_at: new Date().toISOString(),
                }
              : item
          )
        );
      } catch {
        acknowledgedRef.current.delete(messageId);
      }
    },
    [conversationId, token]
  );

  const loadMessages = useCallback(
    async (id = conversationId, accessToken = token) => {
      if (!id || !accessToken) return;

      try {
        const response = await fetch(
          `/api/support/messages?conversationId=${encodeURIComponent(id)}`,
          {
            headers: { "x-support-token": accessToken },
            cache: "no-store",
          }
        );

        if (response.status === 401) {
          clearSession();
          setError("Your session has expired. Please retrieve your conversation again.");
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || "Unable to load conversation.");
          return;
        }

        setMessages(data.messages || []);
        setError("");
      } catch {
        setError("Unable to connect. Please try again.");
      }
    },
    [conversationId, token, clearSession]
  );

  // Restore an existing session or process a recovery link.
  useEffect(() => {
    async function initializePage() {
      const params = new URLSearchParams(window.location.search);
      const recoveryToken = params.get("token");

      if (recoveryToken) {
        setRecovering(true);
        setError("");

        try {
          const response = await fetch("/api/support/recovery/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ token: recoveryToken }),
          });

          const data = await response.json();

          if (!response.ok || !data.success) {
            throw new Error(
              data.message ||
                "This recovery link is invalid or has expired."
            );
          }

          const session: Session = {
            conversationId: data.conversationId,
            token: data.token,
            expiresAt: data.expiresAt
              ? new Date(data.expiresAt).getTime()
              : Date.now() + SESSION_DURATION,
            email: data.email || "",
          };

          localStorage.setItem(STORAGE_KEY, JSON.stringify(session));

          setConversationId(session.conversationId);
          setToken(session.token);
          setEmail(session.email);
          setRecoveryEmail(session.email);
          acknowledgedRef.current.clear();

          // Remove the recovery token from the visible URL.
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to verify your recovery link."
          );

          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );
        } finally {
          setRecovering(false);
        }

        return;
      }

      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;

      try {
        const session: Session = JSON.parse(saved);

        if (
          session.conversationId &&
          session.token &&
          session.expiresAt > Date.now()
        ) {
          setConversationId(session.conversationId);
          setToken(session.token);
          setEmail(session.email || "");
        } else {
          localStorage.removeItem(STORAGE_KEY);
          setError(
            "Your previous session expired. Retrieve your conversation to continue."
          );
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    initializePage();
  }, []);

  // Automatically expire the visitor session after one hour.
  useEffect(() => {
    if (!conversationId || !token) return;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    let session: Session;

    try {
      session = JSON.parse(saved);
    } catch {
      clearSession();
      return;
    }

    const remaining = session.expiresAt - Date.now();

    if (remaining <= 0) {
      clearSession();
      setError("Your session has expired. Please retrieve your conversation again.");
      return;
    }

    const timeout = window.setTimeout(() => {
      clearSession();
      setError("Your session has expired. Please retrieve your conversation again.");
    }, remaining);

    return () => window.clearTimeout(timeout);
  }, [conversationId, token, clearSession]);

  // Poll for new messages.
  useEffect(() => {
    if (!conversationId || !token) return;

    loadMessages();

    const interval = window.setInterval(() => {
      loadMessages();
    }, 4000);

    return () => window.clearInterval(interval);
  }, [conversationId, token, loadMessages]);

  // Mark visible support messages as read.
  useEffect(() => {
    const container = chatRef.current;

    if (!container || !conversationId || !token) return;

    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const messageId = (entry.target as HTMLElement).dataset.messageId;
          if (messageId) acknowledgeRead(messageId);
        });
      },
      {
        root: container,
        threshold: 0.75,
      }
    );

    container
      .querySelectorAll('[data-sender="admin"]')
      .forEach((element) => observerRef.current?.observe(element));

    return () => observerRef.current?.disconnect();
  }, [messages, conversationId, token, acknowledgeRead]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function startConversation(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const response = await fetch("/api/support/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: normalizedEmail,
          message,
        }),
      });

      const data = await response.json();

      if (data.requiresRecovery) {
        setRecoveryEmail(normalizedEmail);
        setMode("recover");
        setRecoverySent(false);
        setError(data.message || "Please retrieve your existing conversation.");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to start chat.");
      }

      const session: Session = {
        conversationId: data.conversationId,
        token: data.token,
        expiresAt: Date.now() + SESSION_DURATION,
        email: normalizedEmail,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));

      setConversationId(data.conversationId);
      setToken(data.token);
      setEmail(normalizedEmail);
      setMessage("");
      setMessages([]);
      acknowledgedRef.current.clear();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function requestRecovery(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setRecoverySent(false);

    try {
      const response = await fetch("/api/support/recovery/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: recoveryEmail.trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to process your request.");
      }

      setRecoverySent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to process your recovery request."
      );
    } finally {
      setLoading(false);
    }
  }

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();

    const text = message.trim();

    if (!text || sending || !conversationId || !token) return;

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/support/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-support-token": token,
        },
        body: JSON.stringify({ conversationId, message: text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Message not sent.");
      }

      setMessages((current) => [...current, data.message]);
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSending(false);
    }
  }

  async function saveEdit(messageId: string) {
    const text = editingText.trim();

    if (!text || text.length > 3000) return;

    try {
      const response = await fetch("/api/support/messages", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-support-token": token,
        },
        body: JSON.stringify({
          conversationId,
          action: "edit",
          messageId,
          message: text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to edit message.");
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === messageId ? data.message : item
        )
      );

      setEditingId("");
      setEditingText("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to edit message."
      );
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString([], {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function formatTime(date: string) {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function statusLabel(item: Message) {
    if (item.delivery_status === "read") return "Read";
    if (item.delivery_status === "delivered") return "Delivered";
    return "Sent";
  }

  return (
    <main className="min-h-screen bg-[#F5F5F3] px-4 py-8 text-[#070735] sm:py-12">
      <div className="mx-auto flex max-w-2xl flex-col">
        <header className="mb-10 flex items-center justify-between">
          <a href="/" className="text-lg font-black tracking-tight">
            TRUMP47
          </a>

          <a
            href="/"
            className="text-sm text-[#070735]/60 transition hover:text-[#C41220]"
          >
            Back to Website
          </a>
        </header>

        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C41220]">
            Trump47 Support
          </p>

          <h1 className="text-3xl font-semibold sm:text-4xl">
            How can we help?
          </h1>

          <p className="mt-3 text-sm text-[#070735]/60">
            Send us a message. Our support team will respond here.
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-[#070735]/10 bg-white shadow-xl">
          <div className="flex items-center gap-3 border-b border-[#070735]/10 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C41220] font-bold text-white">
              T
            </div>

            <div>
              <p className="font-semibold">Trump47 Support</p>
              <p className="text-xs text-[#070735]/50">
                Customer Support
              </p>
            </div>
          </div>

          {!conversationId ? (
            <>
              {recovering ? (
                <div className="p-10 text-center">
                  <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#070735]/10 border-t-[#C41220]" />
                  <p className="font-semibold">
                    Verifying your recovery link...
                  </p>
                  <p className="mt-2 text-sm text-[#070735]/60">
                    Please wait while we securely restore your conversation.
                  </p>
                </div>
              ) : mode === "new" ? (
                <form
                  onSubmit={startConversation}
                  className="space-y-4 p-6"
                >
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Your name
                    </label>

                    <input
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[#070735]/15 bg-[#F5F5F3] px-4 py-3 outline-none focus:border-[#C41220]"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email address
                    </label>

                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-[#070735]/15 bg-[#F5F5F3] px-4 py-3 outline-none focus:border-[#C41220]"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      How can we help?
                    </label>

                    <textarea
                      required
                      maxLength={3000}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-lg border border-[#070735]/15 bg-[#F5F5F3] px-4 py-3 outline-none focus:border-[#C41220]"
                      placeholder="Write your message..."
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[#C41220] px-5 py-3 font-semibold text-white transition hover:bg-red-800 disabled:opacity-50"
                  >
                    {loading ? "Starting conversation..." : "Start conversation"}
                  </button>

                  <div className="border-t border-[#070735]/10 pt-4 text-center">
                    <p className="text-sm text-[#070735]/60">
                      Already have a conversation?
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setMode("recover");
                        setRecoveryEmail(email);
                        setError("");
                        setRecoverySent(false);
                      }}
                      className="mt-1 text-sm font-semibold text-[#C41220] hover:underline"
                    >
                      Retrieve it here
                    </button>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={requestRecovery}
                  className="space-y-5 p-6"
                >
                  <div>
                    <h2 className="text-xl font-semibold">
                      Retrieve your conversation
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#070735]/60">
                      Enter the email address associated with your previous
                      support conversation. We'll send you a secure recovery
                      link if a conversation exists.
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email address
                    </label>

                    <input
                      required
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => {
                        setRecoveryEmail(e.target.value);
                        setRecoverySent(false);
                      }}
                      className="w-full rounded-lg border border-[#070735]/15 bg-[#F5F5F3] px-4 py-3 outline-none focus:border-[#C41220]"
                      placeholder="you@example.com"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600">{error}</p>
                  )}

                  {recoverySent && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-semibold text-green-800">
                        Check your email
                      </p>
                      <p className="mt-1 text-sm text-green-700">
                        If a conversation exists for this email, recovery
                        instructions will be sent shortly. The link expires
                        after 15 minutes.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !recoveryEmail.trim()}
                    className="w-full rounded-lg bg-[#C41220] px-5 py-3 font-semibold text-white transition hover:bg-red-800 disabled:opacity-50"
                  >
                    {loading ? "Sending request..." : "Send recovery link"}
                  </button>

                  <div className="border-t border-[#070735]/10 pt-4 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("new");
                        setError("");
                        setRecoverySent(false);
                      }}
                      className="text-sm font-semibold text-[#C41220] hover:underline"
                    >
                      Back to new conversation
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <>
              <div
                ref={chatRef}
                className="h-[420px] space-y-5 overflow-y-auto bg-[#070735] p-5 text-white"
              >
                {messages.map((item, index) => {
                  const previous = messages[index - 1];

                  const showDate =
                    !previous ||
                    formatDate(previous.created_at) !==
                      formatDate(item.created_at);

                  return (
                    <div key={item.id}>
                      {showDate && (
                        <div className="my-4 text-center">
                          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] text-white/60">
                            {formatDate(item.created_at)}
                          </span>
                        </div>
                      )}

                      <div
                        data-message-id={item.id}
                        data-sender={item.sender_type}
                        className={`flex ${
                          item.sender_type === "visitor"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                            item.sender_type === "visitor"
                              ? "rounded-br-sm bg-[#C41220]"
                              : "rounded-bl-sm bg-white/10"
                          }`}
                        >
                          {item.sender_type === "admin" && (
                            <p className="mb-1 text-xs font-semibold text-white/70">
                              Support Representative
                            </p>
                          )}

                          {editingId === item.id ? (
                            <div className="space-y-2">
                              <textarea
                                value={editingText}
                                onChange={(e) =>
                                  setEditingText(e.target.value)
                                }
                                maxLength={3000}
                                rows={3}
                                className="w-full rounded-lg bg-black/20 p-2 text-sm outline-none"
                              />

                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => saveEdit(item.id)}
                                  className="text-xs font-semibold underline"
                                >
                                  Save
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingId("");
                                    setEditingText("");
                                  }}
                                  className="text-xs text-white/60"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="whitespace-pre-wrap break-words text-sm">
                              {item.message}
                            </p>
                          )}

                          <div className="mt-2 flex flex-wrap items-center justify-end gap-2 text-[10px] text-white/50">
                            {item.edited_at && <span>Edited</span>}

                            <span>{formatTime(item.created_at)}</span>

                            {item.sender_type === "visitor" && (
                              <span>{statusLabel(item)}</span>
                            )}
                          </div>

                          {item.sender_type === "visitor" &&
                            editingId !== item.id && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingId(item.id);
                                  setEditingText(item.message);
                                }}
                                className="mt-2 text-[10px] text-white/70 underline hover:text-white"
                              >
                                Edit message
                              </button>
                            )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={sendMessage}
                className="border-t border-[#070735]/10 bg-white p-4"
              >
                {error && (
                  <p className="mb-2 text-sm text-red-600">{error}</p>
                )}

                <div className="flex gap-2">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={3000}
                    placeholder="Write a message..."
                    className="min-w-0 flex-1 rounded-lg border border-[#070735]/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#C41220]"
                  />

                  <button
                    type="submit"
                    disabled={sending || !message.trim()}
                    className="rounded-lg bg-[#C41220] px-5 font-semibold text-white disabled:opacity-50"
                  >
                    {sending ? "..." : "Send"}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>

        <p className="mt-5 text-center text-xs text-[#070735]/50">
          Please allow our support team some time to respond.
        </p>
      </div>
    </main>
  );
}

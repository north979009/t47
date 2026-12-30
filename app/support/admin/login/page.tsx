
"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSent(false);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/support/admin`,
        shouldCreateUser: false,
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }

    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070735] px-4 text-white">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-8"
      >
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C41220]">
            Trump47
          </p>
          <h1 className="text-2xl font-semibold">Support Admin</h1>
          <p className="mt-2 text-sm text-white/50">
            Sign in using your administrator email.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm text-white/70">
            Admin email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-[#C41220]"
            placeholder="Enter your admin email"
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        {sent && (
          <p className="text-sm text-green-400">
            Sign-in link sent. Check your email inbox.
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#C41220] px-5 py-3 font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Sending link..." : "Send sign-in link"}
        </button>
      </form>
    </main>
  );
}

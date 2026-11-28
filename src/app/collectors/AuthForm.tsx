"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/supabase/env";
import { Arrow } from "@/components/Arrow";

const input =
  "w-full rounded-lg border border-line-dark bg-ink-2 px-4 py-3 text-[15px] text-paper placeholder:text-mute focus:border-taupe focus:outline-none";

export function AuthForm({ next, linkError }: { next: string; linkError: boolean }) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "info"; text: string } | null>(
    linkError ? { tone: "error", text: "That link has expired. Sign in or request a new one." } : null,
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured) return setMessage({ tone: "error", text: "Collector accounts open shortly." });
    setBusy(true);
    setMessage(null);
    const supabase = createClient();

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
      });
      setBusy(false);
      if (error) return setMessage({ tone: "error", text: error.message });
      if (!data.session) {
        return setMessage({ tone: "info", text: "Check your inbox to confirm your email, then come back to redeem your card." });
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMessage({ tone: "error", text: "That email and password don't match." });
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 rounded-full border border-line-dark p-1 text-[13px]" role="tablist">
        {(["signup", "signin"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-full py-2 font-medium transition-colors duration-200 active:opacity-70 ${
              mode === m ? "bg-paper text-ink" : "text-mute-2 hover:text-paper"
            }`}
          >
            {m === "signup" ? "Create account" : "Sign in"}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="label mb-2 block text-[10px] text-mute-2">Email</span>
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
      </label>
      <label className="block">
        <span className="label mb-2 block text-[10px] text-mute-2">Password</span>
        <input
          type="password"
          required
          minLength={8}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
      </label>
      {message && (
        <p role={message.tone === "error" ? "alert" : "status"} className={`text-[13px] ${message.tone === "error" ? "text-[#e3a79a]" : "text-ivory"}`}>
          {message.text}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-paper py-3.5 text-[14px] font-medium text-ink transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
      >
        {busy ? "One moment…" : mode === "signup" ? "Create your Juamé account" : "Sign in"} <Arrow />
      </button>
    </form>
  );
}

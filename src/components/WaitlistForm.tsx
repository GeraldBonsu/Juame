"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/supabase/env";
import { Arrow } from "./Arrow";

type State = { kind: "idle" | "loading" | "done" | "error"; message?: string };

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured) {
      setState({ kind: "error", message: "The waitlist opens shortly. Please try again soon." });
      return;
    }
    setState({ kind: "loading" });
    const { error } = await createClient().from("waitlist").insert({ email: email.trim().toLowerCase() });
    if (!error || error.code === "23505") {
      setState({
        kind: "done",
        message: error ? "You're already on the list. We'll be in touch." : "You're on the list. We'll write before Equinox is released.",
      });
      return;
    }
    setState({ kind: "error", message: "Something went wrong. Check your email address and try again." });
  }

  if (state.kind === "done") {
    return (
      <p role="status" className="font-display text-2xl text-ink sm:text-3xl">
        {state.message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:border sm:border-ink sm:bg-paper sm:p-1.5 sm:shadow-[var(--shadow-elevated)]">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-full border border-ink bg-paper px-5 py-3 text-[15px] text-ink placeholder:text-mute-2 focus:outline-none focus-visible:outline-1.5 sm:border-0 sm:bg-transparent sm:focus-visible:outline-none"
        />
        <button
          type="submit"
          disabled={state.kind === "loading"}
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.03] active:scale-[0.97] disabled:opacity-60"
        >
          {state.kind === "loading" ? "Joining…" : "Join the waitlist"} <Arrow />
        </button>
      </div>
      {state.kind === "error" && (
        <p role="alert" className="mt-3 text-[13px] text-mute">
          {state.message}
        </p>
      )}
      <p className="mt-4 text-[12px] text-mute-2">One email when Equinox opens. Nothing else.</p>
    </form>
  );
}

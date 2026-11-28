"use client";

import { useActionState } from "react";
import { redeemCode, type RedeemState } from "../actions";
import { Arrow } from "@/components/Arrow";

export function RedeemForm() {
  const [state, action, pending] = useActionState<RedeemState, FormData>(redeemCode, {});
  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="label mb-2 block text-[10px] text-mute-2">Private claim code</span>
        <input
          name="code"
          required
          autoComplete="off"
          spellCheck={false}
          placeholder="JUAME-XXXX-XXXX-XXXX"
          className="w-full rounded-lg border border-line-dark bg-ink-2 px-4 py-4 text-center font-mono text-lg uppercase tracking-[0.14em] text-paper placeholder:text-mute focus:border-taupe focus:outline-none"
        />
      </label>
      {state.error && (
        <p role="alert" className="text-[13px] text-[#e3a79a]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-paper py-3.5 text-[14px] font-medium text-ink transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
      >
        {pending ? "Authenticating…" : "Reveal your artwork"} <Arrow />
      </button>
    </form>
  );
}

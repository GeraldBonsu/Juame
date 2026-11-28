"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-taupe/60 px-6 py-3 text-[13px] tracking-[0.08em] text-ivory transition-colors duration-200 hover:bg-ivory hover:text-ink active:opacity-80"
    >
      Print or save as PDF
    </button>
  );
}

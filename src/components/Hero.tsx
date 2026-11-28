import Link from "next/link";
import { HERO_VIDEO_URL, NAV_LINKS } from "@/lib/site";
import { Monogram } from "./Logo";
import { Arrow } from "./Arrow";

export function SiteNav() {
  return (
    <nav aria-label="Primary" className="flex items-center justify-center gap-2 px-4 pt-4 sm:gap-3 sm:px-8 sm:pt-6">
      <Link
        href="/"
        aria-label="Juamé home"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pill transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.06] active:scale-95 sm:h-11 sm:w-11"
      >
        <Monogram />
      </Link>
      <div className="flex items-center gap-4 rounded-xl bg-pill px-4 py-2.5 sm:gap-10 sm:px-8 sm:py-3">
        {NAV_LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className="relative text-[12px] font-medium text-ink/70 transition-colors duration-200 hover:text-ink active:text-mute sm:text-[14px]"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <header className="relative min-h-screen overflow-hidden bg-paper-2">
      <video
        className="absolute inset-0 h-full w-full object-cover grayscale"
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      {/* Legibility wash for the bottom-left copy — stays neutral whatever video is dropped in */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 0% 100%, rgb(250 250 248 / 0.85) 0%, rgb(250 250 248 / 0.35) 40%, transparent 70%), radial-gradient(80% 40% at 50% 0%, rgb(250 250 248 / 0.35), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteNav />

        <div className="flex flex-1 items-end px-6 pb-10 sm:px-12 sm:pb-16 md:px-20 lg:px-28 lg:pb-20">
          <div className="max-w-xs">
            <a
              href="#equinox"
              className="group mb-3 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink/70 transition-colors duration-200 hover:text-ink active:text-mute"
            >
              Collection 001 — Equinox <Arrow />
            </a>
            <h1 className="mb-3 font-display text-[2.25rem] leading-[1.02] text-ink sm:text-[2.75rem]">
              Solace in every stitch.
            </h1>
            <p className="mb-5 text-[13px] text-mute">Independent fashion house. 100 pieces per colourway.</p>
            <a
              href="#waitlist"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-ink px-5 py-2.5 text-[13px] font-medium text-ink"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative transition-colors duration-200 group-hover:text-paper group-focus-visible:text-paper">
                Join the waitlist
              </span>
              <span className="relative transition-colors duration-200 group-hover:text-paper group-focus-visible:text-paper">
                <Arrow />
              </span>
              <span aria-hidden className="absolute inset-0 rounded-full bg-ink/0 transition-opacity group-active:bg-ink/20" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

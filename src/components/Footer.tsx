import Link from "next/link";
import { Wordmark } from "./Logo";
import { TAGLINE } from "@/lib/site";

const link =
  "text-[14px] text-paper/70 transition-colors duration-200 hover:text-paper active:text-paper/50";

export function Footer() {
  return (
    <footer className="on-dark bg-ink px-6 pb-10 pt-24 text-paper sm:px-12 md:px-20 lg:px-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-14 md:flex-row md:items-end md:justify-between">
          <div>
            <Wordmark tone="white" className="h-14 w-auto sm:h-20" />
            <p className="mt-6 font-display text-2xl italic text-paper/80">{TAGLINE}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3">
            <Link href="/#story" className={link}>Story</Link>
            <Link href="/collectors" className={link}>Collector&apos;s club</Link>
            <Link href="/#equinox" className={link}>Equinox</Link>
            <Link href="/collectors/redeem" className={link}>Redeem a card</Link>
            <Link href="/#archive" className={link}>Archive</Link>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className={link}>Instagram</a>
          </nav>
        </div>
        <div className="mt-20 flex flex-col gap-2 border-t border-line-dark pt-6 text-[12px] text-mute-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Juamé Studios. Independent fashion house.</p>
          <p>100 pieces per colourway.</p>
        </div>
      </div>
    </footer>
  );
}

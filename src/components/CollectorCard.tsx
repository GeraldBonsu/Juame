import { pad3, TAGLINE } from "@/lib/site";

export function YinYang({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="49" fill="var(--color-ink-2)" />
      <path d="M50 1 A49 49 0 0 0 50 99 A24.5 24.5 0 0 0 50 50 A24.5 24.5 0 0 1 50 1 Z" fill="var(--color-ivory)" />
      <circle cx="50" cy="25.5" r="5" fill="var(--color-ink-2)" />
      <circle cx="50" cy="74.5" r="5" fill="var(--color-ivory)" />
    </svg>
  );
}

const frame =
  "absolute inset-0 rounded-[18px] border border-line-dark bg-ink-2 p-3 shadow-[var(--shadow-floating)] sm:p-3.5";
const inner = "flex h-full flex-col items-center rounded-[12px] border border-taupe/60 px-5 text-ivory";

export function CardFront({ edition = 37 }: { edition?: number }) {
  return (
    <div className={frame}>
      <div className={`${inner} pb-4 pt-5`}>
        <p className="label text-[10px] tracking-[0.42em] text-ivory/90">Juamé</p>
        <div className="mt-3 flex aspect-square w-full items-center justify-center bg-ink-3">
          <YinYang className="w-[62%]" />
        </div>
        <p className="label mt-auto pt-3 text-[10px] tracking-[0.36em] text-ivory/80">The Equinox</p>
        <p className="mt-1 text-2xl font-light tracking-tight text-ivory">{pad3(edition)} / 100</p>
        <p className="label mt-1 text-[8px] tracking-[0.3em] text-mute-2">Original artwork · 1 of 1</p>
      </div>
    </div>
  );
}

export function CardBack({ edition = 37 }: { edition?: number }) {
  return (
    <div className={frame}>
      <div className={`${inner} pb-5 pt-8 text-center`}>
        <p className="text-[1.65rem] font-semibold tracking-[0.06em] text-ivory">JUAMÉ</p>
        <p className="mt-1 text-[11px] text-ivory/70">{TAGLINE}</p>
        <span className="my-6 block h-px w-3/4 bg-taupe/50" />
        <p className="label text-[10px] tracking-[0.3em] text-ivory/80">The original 100</p>
        <p className="mt-1 text-3xl font-light text-ivory">{pad3(edition)}</p>
        <div className="scratch mt-5 flex w-[90%] items-center justify-center rounded-md py-3.5">
          <span className="text-[10px] font-bold tracking-[0.14em] text-white/90">PRIVATE CLAIM CODE</span>
        </div>
        <p className="mt-5 text-[10px] leading-[1.9] tracking-[0.12em] text-ivory/75">
          REVEAL YOUR ARTWORK
          <br />
          REGISTER YOUR LEGACY
        </p>
        <p className="label mt-auto text-[8px] tracking-[0.3em] text-mute-2">Collection 001</p>
      </div>
    </div>
  );
}

export function CardPair({ edition = 37 }: { edition?: number }) {
  const card = "relative aspect-[5/7.2] w-full max-w-[290px] transition-transform duration-700 ease-[var(--ease-spring)] hover:-translate-y-2";
  return (
    <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 sm:gap-6">
      <figure className="flex w-full flex-col items-center gap-4">
        <div className={`${card} sm:-rotate-2 sm:hover:rotate-0`}>
          <CardFront edition={edition} />
        </div>
        <figcaption className="text-[13px] text-mute-2">Front — unique artwork</figcaption>
      </figure>
      <figure className="flex w-full flex-col items-center gap-4">
        <div className={`${card} sm:rotate-2 sm:hover:rotate-0`}>
          <CardBack edition={edition} />
        </div>
        <figcaption className="text-[13px] text-mute-2">Back — private redemption code</figcaption>
      </figure>
    </div>
  );
}

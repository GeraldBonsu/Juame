const NODES = [
  { title: "Fashion", sub: "Limited releases", pos: "left-1/2 top-0 -translate-x-1/2" },
  { title: "Physical art", sub: "Collector cards", pos: "left-0 top-[22%]" },
  { title: "Digital art", sub: "Unique editions", pos: "right-0 top-[22%]" },
  { title: "The Archive", sub: "Brand history", pos: "left-0 bottom-[22%]" },
  { title: "The Circle", sub: "Private access", pos: "right-0 bottom-[22%]" },
  { title: "Marketplace", sub: "Future resale", pos: "left-1/2 bottom-0 -translate-x-1/2" },
];

const node =
  "rounded-2xl border border-line-dark bg-ink-2 px-6 py-4 text-center shadow-[0_1px_0_rgb(255_255_255/0.04)_inset,0_20px_40px_-20px_rgb(0_0_0/0.8)] transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1";

export function Ecosystem() {
  return (
    <>
      {/* Desktop: radial diagram */}
      <div className="relative mx-auto hidden aspect-[1.14] w-full max-w-[760px] md:block">
        <svg viewBox="0 0 1140 1000" className="absolute inset-0 h-full w-full" aria-hidden>
          <g stroke="var(--color-mute-2)" strokeWidth="2.5" strokeDasharray="10 9" opacity="0.7">
            <line x1="570" y1="125" x2="570" y2="370" />
            <line x1="570" y1="630" x2="570" y2="877" />
            <line x1="250" y1="330" x2="440" y2="430" />
            <line x1="890" y1="330" x2="700" y2="430" />
            <line x1="250" y1="670" x2="440" y2="570" />
            <line x1="890" y1="670" x2="700" y2="570" />
          </g>
        </svg>
        <div className="absolute left-1/2 top-1/2 flex h-[28%] w-[24.5%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-taupe/70 bg-ink-2 shadow-[0_0_0_10px_rgb(184_172_152/0.05),0_30px_60px_-20px_rgb(0_0_0/0.9)]">
          <p className="text-3xl font-semibold tracking-[0.04em] text-paper">JUAMÉ</p>
          <p className="label mt-1 text-[10px] text-mute-2">The ecosystem</p>
        </div>
        {NODES.map((n) => (
          <div key={n.title} className={`absolute w-[30%] ${n.pos}`}>
            <div className={node}>
              <p className="text-lg font-semibold text-paper">{n.title}</p>
              <p className="text-[13px] text-mute-2">{n.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: hub + list */}
      <div className="md:hidden">
        <div className="mx-auto flex aspect-square w-44 flex-col items-center justify-center rounded-full border-2 border-taupe/70 bg-ink-2">
          <p className="text-2xl font-semibold tracking-[0.04em] text-paper">JUAMÉ</p>
          <p className="label mt-1 text-[9px] text-mute-2">The ecosystem</p>
        </div>
        <span aria-hidden className="mx-auto block h-8 w-px border-l-2 border-dashed border-mute-2/60" />
        <ul className="grid grid-cols-2 gap-3">
          {NODES.map((n) => (
            <li key={n.title} className={node}>
              <p className="font-semibold text-paper">{n.title}</p>
              <p className="text-[12px] text-mute-2">{n.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

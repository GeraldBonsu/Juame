import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { CardPair } from "@/components/CollectorCard";
import { Ecosystem } from "@/components/Ecosystem";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Footer } from "@/components/Footer";
import { Arrow } from "@/components/Arrow";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "@/lib/supabase/env";
import { pad3 } from "@/lib/site";

export const revalidate = 60;

const STEPS = [
  ["Purchase the Equinox Bag", "One of 100 limited-edition physical bags."],
  ["Discover your collector's card", "A sealed card containing one randomly allocated original artwork."],
  ["Create your Juamé account", "Visit the collector's section of the website."],
  ["Redeem your private code", "Authenticate your card using a secure, single-use redemption code."],
  ["Unlock your 1-of-1 digital artwork", "Reveal the full-resolution artwork, its story and its edition information."],
  ["Become a founding collector", "Receive recognition within the Juamé ecosystem and any confirmed future collector privileges."],
  ["Keep, collect or transfer", "Potentially transfer or resell the collectible once a secure ownership-transfer system has been introduced."],
];

const PERSPECTIVES = [
  ["001 — Equinox", "Guangzhou, China", "100 original perspectives", true],
  ["002 — Future collection", "Japan", "A new photographic series", false],
  ["003 — Future collection", "Ghana", "A new photographic series", false],
  ["004 — Future collection", "Italy", "A new photographic series", false],
  ["005 — Future collection", "Morocco", "A new photographic series", false],
] as const;

async function getClaimedCount() {
  if (!supabaseConfigured) return 0;
  try {
    const { data } = await createClient(SUPABASE_URL, SUPABASE_ANON_KEY).rpc("claimed_count");
    return typeof data === "number" ? data : 0;
  } catch {
    return 0;
  }
}

function DualityArt() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden>
      <rect width="400" height="500" fill="var(--color-ivory)" />
      <path d="M200 0 H400 V500 H200 C 320 420 320 330 200 250 C 80 170 80 80 200 0 Z" fill="var(--color-ink)" />
      <circle cx="300" cy="130" r="26" fill="var(--color-ivory)" />
      <circle cx="100" cy="370" r="26" fill="var(--color-ink)" />
      <path d="M200 0 C 80 80 80 170 200 250 C 320 330 320 420 200 500" fill="none" stroke="var(--color-taupe)" strokeWidth="1.5" strokeDasharray="2 7" />
    </svg>
  );
}

export default async function Home() {
  const claimed = await getClaimedCount();

  return (
    <main>
      <Hero />

      {/* ── Story ─────────────────────────────────────────────── */}
      <section id="story" className="grain scroll-mt-8 px-6 py-28 sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="relative z-[2] mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div>
            <Reveal>
              <p className="label text-mute">Equinox — Collection 001</p>
              <h2 className="mt-6 font-display text-[3.25rem] sm:text-[4.5rem] lg:text-[5.5rem]">A study in duality.</h2>
              <p className="mt-5 font-display text-2xl italic text-mute sm:text-[1.75rem]">
                Where darkness meets light, balance finds its form.
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-10 max-w-xl space-y-5 text-[15px] text-ink/80">
              <p>
                Inspired by the coexistence of opposing forces, the Equinox explores the beauty found within contrast.
                Its architectural silhouette, interlocking curves and contrasting black and ivory lychee-grain leather
                express the relationship between structure and fluidity, order and chaos, simplicity and expression.
              </p>
              <p>
                Conceived on paper and brought to life in Guangzhou, China, the Equinox represents a journey beyond
                design. Travelling to meet our manufacturer, strengthen our relationship and deepen our understanding of
                materiality and craftsmanship, we discovered that the story behind a creation can be just as meaningful
                as the creation itself.
              </p>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2px] shadow-[var(--shadow-floating)]">
              <DualityArt />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Numbers ───────────────────────────────────────────── */}
      <section aria-label="Equinox at a glance" className="border-y border-line px-6 sm:px-12 md:px-20 lg:px-28">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {[
            ["100", "Pieces in the inaugural colourway"],
            ["100", "Photographs captured in Guangzhou"],
            ["1/1", "Unique artwork with every bag"],
            ["001", "The first of many journeys"],
          ].map(([n, l], i) => (
            <div key={l} className={`py-10 md:py-14 ${i % 2 ? "pl-6" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""}`}>
              <dt className="font-display text-5xl sm:text-6xl">{n}</dt>
              <dd className="mt-2 max-w-[14rem] text-[13px] leading-[1.5] text-mute">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Equinox ───────────────────────────────────────────── */}
      <section id="equinox" className="on-dark scroll-mt-0 bg-ink px-6 py-28 text-paper sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2 md:gap-20">
          <Reveal>
            <figure className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-ink-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://placehold.co/1200x1500/161615/e6dccb/png?text=Equinox%0AProduct+photography&font=playfair-display"
                alt="Equinox bag — product photography coming soon"
                className="h-full w-full object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-taupe/10 mix-blend-multiply" />
              <figcaption className="label absolute bottom-6 left-6 text-ivory/80">Black &amp; ivory · Lychee grain</figcaption>
            </figure>
          </Reveal>
          <div>
            <Reveal>
              <p className="label text-taupe">The Equinox</p>
              <h2 className="mt-6 font-display text-[3rem] sm:text-[4rem]">Structure, held in fluid form.</h2>
            </Reveal>
            <Reveal delay={120}>
              <dl className="mt-12 divide-y divide-line-dark border-y border-line-dark">
                {[
                  ["Material", "Black and ivory lychee-grain leather"],
                  ["Silhouette", "Architectural, with interlocking curves"],
                  ["Made in", "Guangzhou, China"],
                  ["Edition", "Limited to 100 pieces"],
                  ["Included", "A sealed collector's card · 1-of-1 artwork"],
                  ["Status", "Coming soon"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4 text-[14px] sm:grid-cols-[9rem_1fr]">
                    <dt className="text-mute-2">{k}</dt>
                    <dd className="text-paper/90">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#waitlist"
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[14px] font-medium text-ink transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.03] active:scale-[0.97]"
              >
                Reserve your place <Arrow />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Collector's card ──────────────────────────────────── */}
      <section className="grain px-6 py-28 sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="relative z-[2] mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="label text-mute">The collector&apos;s card</p>
            <h2 className="mt-6 font-display text-[3rem] sm:text-[4rem]">No two artworks are the same.</h2>
            <div className="mt-8 max-w-md space-y-5 text-[15px] text-ink/80">
              <p>
                During this journey, 100 unique photographs were captured throughout Guangzhou. Each preserves a moment
                in time — an observation, an encounter or a perspective that can never be identically recreated.
              </p>
              <p>
                Every Equinox comes with a randomly allocated physical collector&apos;s card, designed with the same
                level of consideration as the bag itself — redeemable as a unique, authenticated digital artwork within
                the Juamé archive.
              </p>
            </div>
            <p className="mt-8 text-[12px] text-mute-2">Illustrative card. Each card features a different original photograph.</p>
          </Reveal>
          <Reveal delay={150}>
            <CardPair />
          </Reveal>
        </div>
      </section>

      {/* ── The journey ───────────────────────────────────────── */}
      <section id="collectors" className="scroll-mt-8 border-t border-line bg-paper-2 px-6 py-28 sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal className="md:sticky md:top-16 md:self-start">
            <p className="label text-mute">From bag to archive</p>
            <h2 className="mt-6 font-display text-[3rem] sm:text-[4rem]">Your ownership story.</h2>
            <p className="mt-6 max-w-sm text-[15px] text-ink/80">No two ownership stories are identical. Here is how yours unfolds.</p>
            <Link
              href="/collectors"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-[14px] font-medium transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Enter the collector&apos;s club <Arrow />
            </Link>
          </Reveal>
          <ol>
            {STEPS.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 40} className="grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr]">
                <div className="flex flex-col items-center">
                  <span className="font-display text-4xl leading-none text-ink/80 sm:text-5xl">{i + 1}</span>
                  {i < STEPS.length - 1 && <span aria-hidden className="mt-3 w-px flex-1 bg-ink/20" />}
                </div>
                <div className="pb-12">
                  <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">{title}</h3>
                  <p className="mt-2 max-w-md text-[15px] text-mute">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Ecosystem ─────────────────────────────────────────── */}
      <section className="on-dark bg-ink px-6 py-28 text-paper sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label text-taupe">The ecosystem</p>
            <h2 className="mt-6 font-display text-[3rem] sm:text-[4rem]">Fashion, art, identity and time.</h2>
            <p className="mx-auto mt-6 max-w-lg text-[15px] text-paper/70">
              The Equinox is not simply an accessory. It is the first piece of a house where every release connects to
              something larger.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-16 md:mt-20">
            <Ecosystem />
          </Reveal>
        </div>
      </section>

      {/* ── Perspectives Without Borders ──────────────────────── */}
      <section id="archive" className="grain scroll-mt-0 px-6 py-28 sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="relative z-[2] mx-auto max-w-6xl">
          <Reveal className="max-w-2xl">
            <p className="label text-mute">The archive</p>
            <h2 className="mt-6 font-display text-[3rem] sm:text-[4rem]">Perspectives Without Borders.</h2>
            <p className="mt-6 max-w-xl text-[15px] text-ink/80">
              As Juamé travels across borders, future collections will draw inspiration from different cultures,
              environments and experiences. Each journey leaves behind its own collection of photographic memories.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-16">
            <table className="w-full text-left">
              <thead>
                <tr className="label border-b border-ink text-mute">
                  <th className="py-4 pr-6 font-medium">Collection</th>
                  <th className="py-4 pr-6 font-medium">Destination</th>
                  <th className="hidden py-4 font-medium sm:table-cell">Photographic archive</th>
                </tr>
              </thead>
              <tbody>
                {PERSPECTIVES.map(([c, d, a, live]) => (
                  <tr key={c} className={`border-b border-line ${live ? "" : "text-mute"}`}>
                    <td className="py-6 pr-4 font-display text-xl sm:pr-6 sm:text-3xl">{c}</td>
                    <td className="py-6 pr-6 text-[15px]">
                      {d}
                      <span className="block text-[13px] text-mute sm:hidden">{a}</span>
                    </td>
                    <td className="hidden py-6 text-[15px] sm:table-cell">
                      {a}
                      {live && <span className="label ml-3 rounded-full bg-ink px-2.5 py-1 text-[9px] text-paper">Now</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal delay={160} className="mt-20 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="label text-mute">The original 100</p>
              <p className="mt-4 font-display text-6xl">
                {pad3(claimed)}
                <span className="text-mute-2"> / 100</span>
              </p>
              <p className="mt-2 text-[13px] text-mute">Artworks claimed by founding collectors.</p>
            </div>
            <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5 sm:gap-2" aria-hidden>
              {Array.from({ length: 100 }, (_, i) => (
                <span
                  key={i}
                  className={`aspect-square rounded-full ${i < claimed ? "bg-ink" : "border border-ink/25"}`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Closing + waitlist ────────────────────────────────── */}
      <section id="waitlist" className="scroll-mt-0 border-t border-line bg-paper-2 px-6 py-28 sm:px-12 md:px-20 md:py-40 lg:px-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="label text-mute">Collection 001 — Equinox · Coming soon</p>
            <h2 className="mt-8 font-display text-[2.75rem] sm:text-[4rem] lg:text-[5rem]">
              A piece of our journey,
              <br />
              <em className="text-mute">now part of yours.</em>
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-12 flex justify-center">
            <WaitlistForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}

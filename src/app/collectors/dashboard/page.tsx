import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ArtworkImage, type Artwork } from "@/components/ArtworkImage";
import { Arrow } from "@/components/Arrow";
import { pad3 } from "@/lib/site";
import { signOut } from "../actions";

export const metadata: Metadata = { title: "Your collection — Juamé" };

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ revealed?: string }> }) {
  const { revealed } = await searchParams;
  const supabase = await createClient();

  const [{ data: collector }, { data: artworks }] = await Promise.all([
    supabase.from("collectors").select("member_number, founding").maybeSingle(),
    supabase
      .from("artworks")
      .select("edition, collection, title, story, location, image_url, claimed_at")
      .order("claimed_at", { ascending: false }),
  ]);

  const owned = (artworks ?? []) as Artwork[];
  const collections = new Set(owned.map((a) => a.collection)).size;

  return (
    <main className="py-12 md:py-16">
      <p className="label text-taupe">The Collector&apos;s Club</p>
      <h1 className="mt-5 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-paper sm:text-[3.5rem]">
        Your collection.
      </h1>

      <div className="mt-6 flex items-center justify-between gap-4">
        {collector ? (
          <span className="rounded-full bg-ink-3 px-4 py-1.5 text-[14px] text-paper/90">
            {collector.founding ? "Founding collector" : "Collector"}
          </span>
        ) : (
          <span className="rounded-full border border-line-dark px-4 py-1.5 text-[14px] text-mute-2">Awaiting your first card</span>
        )}
        {collector && <span className="text-[15px] text-mute-2">Member {pad3(collector.member_number)}</span>}
      </div>

      {revealed && (
        <p role="status" className="mt-8 rounded-xl border border-taupe/40 bg-taupe/10 px-5 py-4 text-[14px] text-ivory">
          Authenticated. Artwork {pad3(Number(revealed))} / 100 is now part of your collection.
        </p>
      )}

      {owned.length === 0 ? (
        <section className="mt-10 rounded-2xl border border-dashed border-line-dark px-6 py-16 text-center">
          <p className="font-display text-3xl text-paper">Your archive is waiting.</p>
          <p className="mx-auto mt-3 max-w-sm text-[15px] text-paper/60">
            Redeem the private code on the back of your collector&apos;s card to reveal your 1-of-1 artwork.
          </p>
          <Link
            href="/collectors/redeem"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[14px] font-medium text-ink transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.03] active:scale-[0.97]"
          >
            Redeem a card <Arrow />
          </Link>
        </section>
      ) : (
        <div className="mt-8 grid gap-12">
          {owned.map((a) => (
            <article key={a.edition} className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-10">
              <ArtworkImage artwork={a} className="aspect-[16/10]" />
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-[1.9rem] font-semibold leading-tight tracking-[-0.02em] text-paper">{a.title}</h2>
                    <p className="mt-2 text-[15px] text-mute-2">Collection {a.collection} — Equinox</p>
                    <p className="text-[15px] text-mute-2">Artwork {pad3(a.edition)} / 100 · Unique edition 1/1</p>
                  </div>
                  <ShieldCheck aria-label="Authenticated" className="mt-1 shrink-0 text-taupe" size={30} strokeWidth={1.5} />
                </div>
                {a.story && <p className="mt-5 text-[14px] text-paper/60">{a.story}</p>}
                <Link
                  href={`/collectors/certificate/${a.edition}`}
                  className="mt-8 block border border-taupe/60 py-4 text-center text-[13px] tracking-[0.12em] text-ivory transition-colors duration-200 hover:bg-ivory hover:text-ink active:opacity-80"
                >
                  VIEW CERTIFICATE OF AUTHENTICITY
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <dl className="mt-14 grid grid-cols-2 border-t border-line-dark pt-8">
        <div>
          <dt className="text-[15px] text-mute-2">Artworks owned</dt>
          <dd className="mt-2 text-5xl font-semibold tracking-[-0.03em] text-paper">{String(owned.length).padStart(2, "0")}</dd>
        </div>
        <div>
          <dt className="text-[15px] text-mute-2">Collections owned</dt>
          <dd className="mt-2 text-5xl font-semibold tracking-[-0.03em] text-paper">{String(collections).padStart(2, "0")}</dd>
        </div>
      </dl>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6">
        <Link href="/collectors/redeem" className="group inline-flex items-center gap-2 text-[14px] text-paper/80 transition-colors duration-200 hover:text-paper active:text-mute-2">
          Redeem another card <Arrow />
        </Link>
        <form action={signOut}>
          <button type="submit" className="text-[13px] text-mute-2 underline-offset-4 transition-colors duration-200 hover:text-paper hover:underline active:text-mute">
            Sign out
          </button>
        </form>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ArtworkImage, type Artwork } from "@/components/ArtworkImage";
import { Wordmark } from "@/components/Logo";
import { PrintButton } from "./PrintButton";
import { pad3, TAGLINE } from "@/lib/site";

export const metadata: Metadata = { title: "Certificate of authenticity — Juamé" };

export default async function CertificatePage({ params }: { params: Promise<{ edition: string }> }) {
  const edition = Number((await params).edition);
  if (!Number.isInteger(edition) || edition < 1 || edition > 100) notFound();

  const supabase = await createClient();
  const [{ data: artwork }, { data: collector }] = await Promise.all([
    supabase
      .from("artworks")
      .select("edition, collection, title, story, location, image_url, claimed_at")
      .eq("edition", edition)
      .maybeSingle(),
    supabase.from("collectors").select("member_number").maybeSingle(),
  ]);
  if (!artwork) notFound();
  const a = artwork as Artwork;

  const claimed = a.claimed_at
    ? new Date(a.claimed_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "—";

  return (
    <main className="py-12 md:py-16">
      <article className="mx-auto max-w-2xl rounded-[20px] border border-line-dark bg-ink-2 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] print:border-black print:bg-white print:text-black">
        <div className="rounded-[14px] border border-taupe/50 px-6 py-10 text-center sm:px-12">
          <Wordmark tone="white" className="mx-auto h-9 w-auto print:invert" />
          <p className="mt-2 text-[12px] text-mute-2">{TAGLINE}</p>
          <p className="label mt-10 text-taupe">Certificate of authenticity</p>
          <h1 className="mt-4 font-display text-[2.5rem] text-paper sm:text-[3.25rem] print:text-black">{a.title}</h1>

          <ArtworkImage artwork={a} className="mx-auto mt-8 aspect-[16/10] w-full" />

          <dl className="mt-10 grid grid-cols-2 gap-y-6 text-left text-[14px] sm:grid-cols-3">
            {[
              ["Collection", `${a.collection} — Equinox`],
              ["Edition", `${pad3(a.edition)} / 100`],
              ["Format", "Unique edition 1/1"],
              ["Captured in", a.location ?? "Guangzhou, China"],
              ["Collector", collector ? `Member ${pad3(collector.member_number)}` : "—"],
              ["Authenticated", claimed],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-[9px] text-mute-2">{k}</dt>
                <dd className="mt-1 text-paper/90 print:text-black">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mx-auto mt-10 max-w-md text-[13px] text-paper/60 print:text-black">
            This certifies that the photograph above is an original, unrepeatable work from the Juamé archive,
            authenticated through a single-use collector&apos;s card issued with the Equinox.
          </p>
          <p className="label mt-8 text-[9px] text-mute-2">
            Certificate JUA-{a.collection}-{pad3(a.edition)}
          </p>
        </div>
      </article>
      <div className="no-print mt-8 flex justify-center">
        <PrintButton />
      </div>
    </main>
  );
}

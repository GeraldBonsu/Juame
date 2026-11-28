import { pad3 } from "@/lib/site";
import { YinYang } from "./CollectorCard";

export type Artwork = {
  edition: number;
  collection: string;
  title: string;
  story: string | null;
  location: string | null;
  image_url: string | null;
  claimed_at: string | null;
};

/** The owner's photograph, or a quiet stand-in until the Guangzhou photographs are uploaded. */
export function ArtworkImage({ artwork, className = "" }: { artwork: Artwork; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line-dark bg-ink-3 ${className}`}>
      {artwork.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={artwork.image_url} alt={artwork.title} className="h-full w-full object-cover grayscale" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <YinYang className="w-[38%] max-w-[220px]" />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-taupe/10 mix-blend-multiply" />
      <span className="label absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1.5 text-[9px] text-ivory backdrop-blur">
        {artwork.location ?? "Guangzhou, China"} · No. {pad3(artwork.edition)}
      </span>
    </div>
  );
}

import type { Metadata } from "next";
import { CardBack } from "@/components/CollectorCard";
import { AuthForm } from "./AuthForm";

export const metadata: Metadata = { title: "The Collector's Club — Juamé" };

export default async function CollectorsPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  const safeNext = next?.startsWith("/collectors") ? next : "/collectors/redeem";

  return (
    <main className="grid gap-16 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
      <div>
        <p className="label text-taupe">The Collector&apos;s Club</p>
        <h1 className="mt-6 font-display text-[3rem] text-paper sm:text-[4rem]">Unlock your 1-of-1.</h1>
        <p className="mt-6 max-w-md text-[15px] text-paper/70">
          Every Equinox carries a sealed card with a private, single-use code. Create your account, redeem it, and your
          original Guangzhou photograph — its story and its edition — becomes yours in the Juamé archive.
        </p>
        <div className="mt-10 max-w-sm">
          <AuthForm next={safeNext} linkError={error === "link"} />
        </div>
      </div>
      <div className="relative mx-auto hidden aspect-[5/7.2] w-full max-w-[300px] rotate-3 md:block">
        <CardBack />
      </div>
    </main>
  );
}

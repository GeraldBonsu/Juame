import type { Metadata } from "next";
import Link from "next/link";
import { RedeemForm } from "./RedeemForm";

export const metadata: Metadata = { title: "Redeem your card — Juamé" };

export default function RedeemPage() {
  return (
    <main className="mx-auto max-w-md py-20 text-center md:py-28">
      <p className="label text-taupe">Redeem your private code</p>
      <h1 className="mt-6 font-display text-[2.75rem] text-paper sm:text-[3.5rem]">Reveal your artwork.</h1>
      <p className="mx-auto mt-5 max-w-sm text-[15px] text-paper/70">
        Gently scratch the panel on the back of your collector&apos;s card. Each code can be redeemed once.
      </p>
      <div className="mt-10 text-left">
        <RedeemForm />
      </div>
      <Link
        href="/collectors/dashboard"
        className="mt-8 inline-block text-[13px] text-mute-2 underline-offset-4 transition-colors duration-200 hover:text-paper hover:underline active:text-mute"
      >
        Go to your collection
      </Link>
    </main>
  );
}

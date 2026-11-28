import Link from "next/link";
import { UserRound } from "lucide-react";
import { Wordmark } from "@/components/Logo";

export default function CollectorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="on-dark min-h-screen bg-ink text-paper"
      style={{
        backgroundImage:
          "radial-gradient(70% 50% at 85% 0%, rgb(184 172 152 / 0.10), transparent 70%), radial-gradient(60% 40% at 0% 100%, rgb(230 220 203 / 0.05), transparent 70%)",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <header className="no-print flex items-center justify-between border-b border-line-dark py-6">
          <Link href="/" aria-label="Juamé home" className="transition-opacity duration-200 hover:opacity-80 active:opacity-60">
            <Wordmark tone="white" className="h-7 w-auto" />
          </Link>
          <Link
            href="/collectors/dashboard"
            aria-label="Your collection"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-taupe/50 text-taupe transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-105 hover:text-ivory active:scale-95"
          >
            <UserRound size={18} strokeWidth={1.6} />
          </Link>
        </header>
        {children}
      </div>
    </div>
  );
}

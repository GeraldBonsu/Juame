import Image from "next/image";

export function Wordmark({ tone = "black", className = "h-5 w-auto" }: { tone?: "black" | "white"; className?: string }) {
  return (
    <Image
      src={tone === "black" ? "/logo-black.png" : "/logo-white.png"}
      alt="Juamé"
      width={1069}
      height={497}
      className={className}
      priority
    />
  );
}

export function Monogram({ className = "h-[18px] w-auto" }: { className?: string }) {
  return <Image src="/monogram-black.png" alt="" aria-hidden width={169} height={384} className={className} priority />;
}

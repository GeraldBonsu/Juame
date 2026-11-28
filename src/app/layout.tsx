import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juamé — Solace in every stitch.",
  description:
    "Independent fashion house. Collection 001 — Equinox: 100 pieces, each with a 1-of-1 photographic artwork from Guangzhou.",
  openGraph: {
    title: "Juamé — Collection 001: Equinox",
    description: "A study in duality. 100 pieces. Solace in every stitch.",
    images: ["/logo-black.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}

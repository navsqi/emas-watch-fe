import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EmasWatch — Harga, Perbandingan & Benchmark Emas Harian",
    template: "%s · EmasWatch",
  },
  description:
    "Pantau harga emas terbaru ANTAM, Galeri 24, dan UBS. Bandingkan harga antar-provider, lihat benchmark historis, dan hitung estimasi emas Anda.",
  applicationName: "EmasWatch",
  keywords: [
    "harga emas",
    "harga emas hari ini",
    "ANTAM",
    "Galeri 24",
    "UBS",
    "benchmark emas",
    "kalkulator emas",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f3ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0b08" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}

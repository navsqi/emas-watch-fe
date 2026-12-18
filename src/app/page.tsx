import { BenchmarkExplorer } from "@/components/benchmark-explorer";
import { GoldCalculator } from "@/components/gold-calculator";
import { Hero } from "@/components/hero";
import { LatestPrices } from "@/components/latest-prices";
import { ProviderComparison } from "@/components/provider-comparison";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBenchmarks, getLatestPrices, getPriceComparison } from "@/lib/prices/service";
import {
  BRAND_IDS,
  type BenchmarkAnchor,
  type BrandId,
} from "@/lib/prices/types";

export default function Home() {
  const latestPrices = getLatestPrices();
  const comparisonGroups = getPriceComparison();
  const benchmarkAnchors = getBenchmarks();

  const benchmarks = Object.fromEntries(
    BRAND_IDS.map((brand) => [
      brand,
      benchmarkAnchors.find((anchor) => anchor.brand === brand) ?? null,
    ]),
  ) as Record<BrandId, BenchmarkAnchor | null>;

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Lewati ke konten utama
      </a>

      <SiteHeader />

      <main id="konten" className="flex-1">
        <Hero latest={latestPrices} />
        <LatestPrices prices={latestPrices} />
        <ProviderComparison groups={comparisonGroups} />

        <section
          id="benchmark"
          aria-labelledby="benchmark-title"
          className="scroll-mt-24 border-t border-border/70 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="benchmark-title"
              index="03"
              eyebrow="Benchmark Historis"
              title="Bandingkan harga hari ini dengan periode sebelumnya"
              description="Pilih provider dan periode untuk melihat perubahan harga jual serta buyback emas 1 gram terhadap harga pada tanggal acuan."
            />
            <BenchmarkExplorer benchmarks={benchmarks} />
          </div>
        </section>

        <section
          id="kalkulator"
          aria-labelledby="kalkulator-title"
          className="scroll-mt-24 border-t border-border/70 bg-surface/40 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="kalkulator-title"
              index="04"
              eyebrow="Kalkulator Emas"
              title="Hitung estimasi nilai emas Anda"
              description="Masukkan berat emas, pilih provider dan jenis harga untuk menghitung estimasi total berdasarkan harga per gram terbaru."
            />
            <GoldCalculator prices={latestPrices} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

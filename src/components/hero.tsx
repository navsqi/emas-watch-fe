import {
  BRAND_MONOGRAMS,
  type BrandPricePoint,
} from "@/lib/prices/types";
import { formatLongDate, formatRupiah } from "@/lib/format";
import { ArrowDownRightIcon, ArrowRightIcon } from "@/components/ui/icons";

type HeroProps = {
  latest: BrandPricePoint[];
};

export function Hero({ latest }: HeroProps) {
  const available = latest.filter((point) => point.isAvailable);
  const sorted = [...available].sort((a, b) => a.sellPrice - b.sellPrice);
  const cheapest = sorted[0];
  const highest = sorted[sorted.length - 1];
  const snapshotDate = latest[0]?.sourceUpdatedDate;

  return (
    <section id="top" className="hero-backdrop relative overflow-hidden border-b border-border/70">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:px-8 lg:py-24">
        <div className="rise-in">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {snapshotDate
              ? `Harga emas 1 gram · ${formatLongDate(snapshotDate)}`
              : "Harga emas harian"}
          </p>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Pantau <span className="text-accent">harga emas</span> sebelum
            mengambil keputusan.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            Bandingkan harga jual dan buyback ANTAM, Galeri 24, dan UBS, lihat
            benchmark historis hingga 3 bulan, lalu hitung estimasi emas Anda
            dalam satu halaman.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#harga-terkini"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-on-accent transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Lihat harga terkini
              <ArrowDownRightIcon className="size-4" />
            </a>
            <a
              href="#benchmark"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Lihat benchmark
              <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="rise-in-delay relative">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/95 p-5 shadow-sm backdrop-blur sm:p-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
            />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Ringkasan 1 gram
                </p>
                <h2 className="mt-1 text-lg font-bold">Harga jual antar-provider</h2>
              </div>
              {snapshotDate ? (
                <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-muted">
                  {formatLongDate(snapshotDate)}
                </span>
              ) : null}
            </div>

            {available.length > 0 ? (
              <>
                <ul className="mt-5 divide-y divide-border">
                  {latest.map((point) => {
                    const isCheapest =
                      available.length > 1 && point.brand === cheapest?.brand;

                    return (
                      <li
                        key={point.brand}
                        className="flex items-center justify-between gap-4 py-3.5 first:pt-0"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-extrabold text-accent"
                          >
                            {BRAND_MONOGRAMS[point.brand]}
                          </span>
                          <div className="min-w-0">
                            <p className="flex flex-wrap items-center gap-2 text-sm font-bold">
                              {point.brandLabel}
                              {isCheapest ? (
                                <span className="rounded-full bg-gain-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gain">
                                  Terendah
                                </span>
                              ) : null}
                            </p>
                            <p className="text-xs text-muted tabular-nums">
                              Buyback {formatRupiah(point.buybackPrice)}
                            </p>
                          </div>
                        </div>
                        <p className="shrink-0 text-right text-base font-extrabold tabular-nums sm:text-lg">
                          {point.isAvailable ? formatRupiah(point.sellPrice) : "—"}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                {cheapest && highest && available.length > 1 ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 px-4 py-3">
                    <p className="text-xs text-muted">
                      Selisih harga jual terendah–tertinggi
                    </p>
                    <p className="text-sm font-extrabold tabular-nums">
                      {formatRupiah(highest.sellPrice - cheapest.sellPrice)}
                    </p>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="mt-5 text-sm text-muted">
                Belum ada data harga yang tersedia.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/section-heading";
import { ClockIcon } from "@/components/ui/icons";
import { formatRupiah, formatWeight } from "@/lib/format";
import {
  BRAND_MONOGRAMS,
  type BrandPricePoint,
} from "@/lib/prices/types";

type LatestPricesProps = {
  prices: BrandPricePoint[];
};

export function LatestPrices({ prices }: LatestPricesProps) {
  const available = prices.filter((price) => price.isAvailable);
  const minSellPrice =
    available.length > 1
      ? Math.min(...available.map((price) => price.sellPrice))
      : null;
  const first = prices[0];

  return (
    <section
      id="harga-terkini"
      aria-labelledby="harga-terkini-title"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="harga-terkini-title"
          index="01"
          eyebrow="Harga Terkini"
          title="Harga emas terbaru dari tiga provider"
          description={
            first
              ? `Harga jual, buyback, dan spread emas ${formatWeight(first.weightGrams)}. ${first.sourceUpdatedLabel}.`
              : "Harga jual, buyback, dan spread emas terbaru."
          }
        />

        {prices.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
            Belum ada harga terbaru yang tersedia.
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {prices.map((price) => {
              const isCheapest =
                minSellPrice !== null &&
                price.isAvailable &&
                price.sellPrice === minSellPrice;

              return (
                <article
                  key={price.brand}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm transition-colors duration-200 hover:border-accent/50 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-sm font-extrabold text-accent"
                      >
                        {BRAND_MONOGRAMS[price.brand]}
                      </span>
                      <div>
                        <h3 className="text-base font-bold">{price.brandLabel}</h3>
                        <p className="text-xs text-muted">
                          Emas {formatWeight(price.weightGrams)}
                        </p>
                      </div>
                    </div>

                    {isCheapest ? (
                      <span className="rounded-full bg-gain-soft px-2.5 py-1 text-[11px] font-bold text-gain">
                        Terendah
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Harga jual
                    </p>
                    <p className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums">
                      {price.isAvailable ? formatRupiah(price.sellPrice) : "—"}
                    </p>
                  </div>

                  <dl className="mt-6 grid gap-3 border-t border-border pt-4 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">Buyback</dt>
                      <dd className="font-semibold tabular-nums">
                        {formatRupiah(price.buybackPrice)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">Spread</dt>
                      <dd className="font-semibold tabular-nums">
                        {formatRupiah(price.spread)}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-5 flex items-center gap-1.5 text-xs text-muted">
                    <ClockIcon className="size-3.5 shrink-0" />
                    {price.sourceUpdatedLabel}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/section-heading";
import { formatCompactWeight, formatRupiah } from "@/lib/format";
import {
  BRAND_IDS,
  BRAND_LABELS,
  type PriceComparisonGroup,
} from "@/lib/prices/types";

type ProviderComparisonProps = {
  groups: PriceComparisonGroup[];
};

export function ProviderComparison({ groups }: ProviderComparisonProps) {
  return (
    <section
      id="perbandingan"
      aria-labelledby="perbandingan-title"
      className="scroll-mt-24 border-t border-border/70 bg-surface/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="perbandingan-title"
          index="02"
          eyebrow="Perbandingan Provider"
          title="Bandingkan harga emas antar-provider per gramasi"
          description="Harga jual dan buyback untuk setiap gramasi yang tersedia. Sel bertanda “Tidak tersedia” berarti provider tidak menyediakan pecahan berat tersebut."
        />

        {groups.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
            Belum ada data perbandingan harga.
          </div>
        ) : (
          <div
            role="region"
            aria-label="Tabel perbandingan harga antar-provider"
            tabIndex={0}
            className="relative mt-8 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Perbandingan harga jual dan buyback emas ANTAM, Galeri 24, dan UBS
                berdasarkan gramasi
              </caption>
              <thead>
                <tr className="border-b border-border bg-surface-2/70 text-xs uppercase tracking-wider text-muted">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 bg-surface-2 px-4 py-3.5 font-semibold sm:px-6"
                  >
                    Gramasi
                  </th>
                  {BRAND_IDS.map((brand) => (
                    <th
                      key={brand}
                      scope="col"
                      className="px-4 py-3.5 font-semibold sm:px-6"
                    >
                      {BRAND_LABELS[brand]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => {
                  const availablePoints = BRAND_IDS.map(
                    (brand) => group.brands[brand],
                  ).filter((point) => point !== null);
                  const minSellPrice =
                    availablePoints.length > 1
                      ? Math.min(...availablePoints.map((point) => point.sellPrice))
                      : null;

                  return (
                    <tr
                      key={group.weightGrams}
                      className="border-b border-border last:border-0"
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-surface px-4 py-4 font-semibold whitespace-nowrap sm:px-6"
                      >
                        {formatCompactWeight(group.weightGrams)}
                      </th>

                      {BRAND_IDS.map((brand) => {
                        const point = group.brands[brand];

                        return (
                          <td key={brand} className="px-4 py-4 align-top sm:px-6">
                            {point ? (
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-bold tabular-nums">
                                    {formatRupiah(point.sellPrice)}
                                  </span>
                                  {minSellPrice !== null &&
                                  point.isAvailable &&
                                  point.sellPrice === minSellPrice ? (
                                    <span className="rounded-full bg-gain-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gain">
                                      Termurah
                                    </span>
                                  ) : null}
                                </div>
                                <p className="mt-1 text-xs text-muted tabular-nums">
                                  Buyback {formatRupiah(point.buybackPrice)}
                                </p>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-muted">
                                <span
                                  aria-hidden="true"
                                  className="flex size-6 shrink-0 items-center justify-center rounded-md border border-dashed border-border text-xs"
                                >
                                  –
                                </span>
                                <span className="text-xs">Tidak tersedia</span>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Harga jual ditampilkan per bar; harga buyback tercantum di bawahnya.
          Label “Termurah” menandai harga jual terendah pada gramasi yang sama.
        </p>
      </div>
    </section>
  );
}

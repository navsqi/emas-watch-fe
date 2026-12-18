"use client";

import { useState } from "react";
import { BenchmarkChart } from "@/components/benchmark-chart";
import { ChangeIndicator } from "@/components/change-indicator";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { InfoIcon } from "@/components/ui/icons";
import {
  formatRupiah,
  formatShortDate,
  formatSignedPercent,
  formatSignedRupiah,
} from "@/lib/format";
import {
  BENCHMARK_PERIODS,
  BRAND_IDS,
  BRAND_LABELS,
  type BenchmarkAnchor,
  type BenchmarkComparison,
  type BrandId,
  type PeriodId,
} from "@/lib/prices/types";

type BenchmarkExplorerProps = {
  benchmarks: Record<BrandId, BenchmarkAnchor | null>;
};

function capitalizeLabel(label: string): string {
  return label.charAt(0).toUpperCase() + label.slice(1);
}

const BRAND_OPTIONS = BRAND_IDS.map((brand) => ({
  value: brand,
  label: BRAND_LABELS[brand],
}));

const PERIOD_OPTIONS = BENCHMARK_PERIODS.map((period) => ({
  value: period.period,
  label: capitalizeLabel(period.label),
}));

function changeTone(change: number | null): string {
  if (change === null || change === 0) return "text-muted";
  return change > 0 ? "text-gain" : "text-loss";
}

function PeriodSummary({
  anchor,
  comparison,
}: {
  anchor: BenchmarkAnchor;
  comparison: BenchmarkComparison | null;
}) {
  if (!comparison) {
    return (
      <aside
        aria-label="Ringkasan periode terpilih"
        className="min-w-0 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
          Periode terpilih
        </p>
        <p className="mt-3 text-sm text-muted">
          Data perbandingan untuk periode ini belum tersedia.
        </p>
      </aside>
    );
  }

  const spread =
    anchor.sellPrice !== null && anchor.buybackPrice !== null
      ? anchor.sellPrice - anchor.buybackPrice
      : null;

  return (
    <aside
      aria-label="Ringkasan periode terpilih"
      className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
        Periode terpilih
      </p>
      <h3 className="mt-1.5 text-xl font-extrabold">{capitalizeLabel(comparison.label)}</h3>
      <p className="mt-1 text-xs text-muted">
        {formatShortDate(comparison.comparisonDate)} →{" "}
        {formatShortDate(anchor.anchorDate)}
      </p>

      <div className="mt-5 rounded-xl bg-surface-2 p-4">
        <p className="text-xs font-medium text-muted">Harga jual 1 gram saat ini</p>
        <p className="mt-1 text-2xl font-extrabold tracking-tight tabular-nums">
          {anchor.sellPrice !== null ? formatRupiah(anchor.sellPrice) : "—"}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <ChangeIndicator
            change={comparison.sellPrice.change}
            percentage={comparison.sellPrice.percentage}
          />
          <span
            className={`text-xs font-semibold tabular-nums ${changeTone(comparison.sellPrice.change)}`}
          >
            {formatSignedRupiah(comparison.sellPrice.change)}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted">
          vs{" "}
          {comparison.sellPrice.comparisonPrice !== null
            ? formatRupiah(comparison.sellPrice.comparisonPrice)
            : "—"}{" "}
          pada {formatShortDate(comparison.comparisonDate)}
        </p>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <dt className="text-muted">Harga buyback saat ini</dt>
          <dd className="font-semibold tabular-nums">
            {anchor.buybackPrice !== null ? formatRupiah(anchor.buybackPrice) : "—"}
          </dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <dt className="text-muted">Perubahan buyback</dt>
          <dd className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <ChangeIndicator
              change={comparison.buybackPrice.change}
              percentage={comparison.buybackPrice.percentage}
            />
            <span
              className={`text-xs font-semibold tabular-nums ${changeTone(comparison.buybackPrice.change)}`}
            >
              {formatSignedRupiah(comparison.buybackPrice.change)}
            </span>
          </dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <dt className="text-muted">Spread saat ini</dt>
          <dd className="font-semibold tabular-nums">
            {spread !== null ? formatRupiah(spread) : "—"}
          </dd>
        </div>
      </dl>

      <p className="mt-5 flex items-start gap-1.5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
        <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
        Perbandingan memakai brand yang sama pada tanggal acuan terdekat sebelum
        tanggal target periode.
      </p>
    </aside>
  );
}

function BenchmarkTable({
  anchor,
  selectedPeriod,
}: {
  anchor: BenchmarkAnchor;
  selectedPeriod: PeriodId;
}) {
  return (
    <div
      role="region"
      aria-label="Tabel benchmark historis harga 1 gram"
      tabIndex={0}
      className="relative min-w-0 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Perbandingan harga 1 gram {anchor.brandLabel} per periode terhadap harga
          pada {formatShortDate(anchor.anchorDate)}
        </caption>
        <thead>
          <tr className="border-b border-border bg-surface-2/70 text-xs uppercase tracking-wider text-muted">
            <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">
              Periode
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">
              Tanggal Acuan
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">
              Harga 1 Gram
            </th>
            <th scope="col" className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-6">
              Perubahan vs {formatShortDate(anchor.anchorDate)}
            </th>
          </tr>
        </thead>
        <tbody>
          {anchor.comparisons.map((comparison) => {
            const selected = comparison.period === selectedPeriod;

            return (
              <tr
                key={comparison.period}
                aria-current={selected ? "true" : undefined}
                className={
                  selected
                    ? "bg-accent-soft/60"
                    : "transition-colors hover:bg-surface-2/40"
                }
              >
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-4 font-semibold sm:px-6"
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full ${
                        selected ? "bg-accent" : "bg-transparent"
                      }`}
                    />
                    <span className="capitalize">{comparison.label}</span>
                    {selected ? (
                      <span className="sr-only">(periode terpilih)</span>
                    ) : null}
                  </span>
                </th>
                <td className="whitespace-nowrap px-4 py-4 text-muted sm:px-6">
                  <span className="text-foreground">
                    {formatShortDate(comparison.comparisonDate)}
                  </span>
                  {comparison.comparisonDate !== comparison.targetDate ? (
                    <span className="block text-xs text-muted">
                      Target {formatShortDate(comparison.targetDate)}
                    </span>
                  ) : null}
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold tabular-nums sm:px-6">
                  {comparison.sellPrice.comparisonPrice !== null
                    ? formatRupiah(comparison.sellPrice.comparisonPrice)
                    : "—"}
                </td>
                <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <ChangeIndicator
                      change={comparison.sellPrice.change}
                      percentage={comparison.sellPrice.percentage}
                    />
                    <span
                      className={`text-xs font-medium tabular-nums ${changeTone(comparison.sellPrice.change)}`}
                    >
                      {formatSignedRupiah(comparison.sellPrice.change)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted tabular-nums">
                    Buyback {formatSignedPercent(comparison.buybackPrice.percentage)}
                  </p>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function BenchmarkExplorer({ benchmarks }: BenchmarkExplorerProps) {
  const [brand, setBrand] = useState<BrandId>("antam");
  const [period, setPeriod] = useState<PeriodId>("1d");

  const anchor = benchmarks[brand];
  const comparison = anchor
    ? (anchor.comparisons.find((item) => item.period === period) ??
      anchor.comparisons[0] ??
      null)
    : null;

  return (
    <div>
      <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5 lg:flex-row lg:items-end lg:justify-between">
        <SegmentedControl
          label="Provider"
          value={brand}
          options={BRAND_OPTIONS}
          onChange={(nextBrand) => setBrand(nextBrand)}
        />
        <SegmentedControl
          label="Periode"
          value={period}
          options={PERIOD_OPTIONS}
          onChange={(nextPeriod) => setPeriod(nextPeriod)}
        />
      </div>

      {anchor ? (
        <>
          <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <BenchmarkChart anchor={anchor} selectedPeriod={period} />
            <PeriodSummary anchor={anchor} comparison={comparison} />
          </div>
          <div className="mt-6">
            <BenchmarkTable anchor={anchor} selectedPeriod={period} />
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm font-semibold">Data benchmark belum tersedia</p>
          <p className="mt-1 text-sm text-muted">
            Belum ada data historis 1 gram untuk provider {BRAND_LABELS[brand]}.
          </p>
        </div>
      )}
    </div>
  );
}

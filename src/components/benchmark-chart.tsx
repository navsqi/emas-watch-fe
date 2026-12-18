import { formatMillions, formatShortDate } from "@/lib/format";
import type { BenchmarkAnchor, PeriodId } from "@/lib/prices/types";

type BenchmarkChartProps = {
  anchor: BenchmarkAnchor;
  selectedPeriod: PeriodId;
};

type ChartPoint = {
  key: string;
  xLabel: string;
  period: PeriodId | "anchor";
  sellPrice: number | null;
  buybackPrice: number | null;
};

const WIDTH = 600;
const HEIGHT = 300;
const MARGIN = { top: 20, right: 14, bottom: 42, left: 64 };
const PLOT_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;

function buildLineSegments(
  points: ChartPoint[],
  getValue: (point: ChartPoint) => number | null,
  xFor: (index: number) => number,
  yFor: (value: number) => number,
): string[] {
  const segments: string[] = [];
  let current: string[] = [];

  points.forEach((point, index) => {
    const value = getValue(point);
    if (value === null) {
      if (current.length > 0) {
        segments.push(current.join(" "));
        current = [];
      }
      return;
    }
    current.push(`${xFor(index).toFixed(1)},${yFor(value).toFixed(1)}`);
  });

  if (current.length > 0) {
    segments.push(current.join(" "));
  }

  return segments;
}

export function BenchmarkChart({ anchor, selectedPeriod }: BenchmarkChartProps) {
  const points: ChartPoint[] = [...anchor.comparisons].reverse().map((comparison) => ({
    key: comparison.period,
    xLabel: comparison.period,
    period: comparison.period,
    sellPrice: comparison.sellPrice.comparisonPrice,
    buybackPrice: comparison.buybackPrice.comparisonPrice,
  }));

  points.push({
    key: "anchor",
    xLabel: "kini",
    period: "anchor",
    sellPrice: anchor.sellPrice,
    buybackPrice: anchor.buybackPrice,
  });

  const values = points
    .flatMap((point) => [point.sellPrice, point.buybackPrice])
    .filter((value): value is number => value !== null);

  const oldestComparison = anchor.comparisons[anchor.comparisons.length - 1];
  const firstDate = oldestComparison?.comparisonDate ?? anchor.anchorDate;

  if (values.length === 0) {
    return (
      <figure className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <figcaption className="text-base font-bold">Pergerakan harga 1 gram</figcaption>
        <p className="mt-4 rounded-xl border border-dashed border-border bg-surface-2 p-6 text-center text-sm text-muted">
          Data harga historis untuk grafik belum tersedia.
        </p>
      </figure>
    );
  }

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const span = rawMax - rawMin || Math.max(rawMax * 0.02, 1);
  const minY = rawMin - span * 0.2;
  const maxY = rawMax + span * 0.2;

  const xFor = (index: number) =>
    MARGIN.left +
    (points.length > 1 ? (index / (points.length - 1)) * PLOT_WIDTH : PLOT_WIDTH / 2);
  const yFor = (value: number) =>
    MARGIN.top + (1 - (value - minY) / (maxY - minY)) * PLOT_HEIGHT;

  const ticks = Array.from(
    { length: 4 },
    (_, index) => maxY - (index / 3) * (maxY - minY),
  );

  const selectedIndex = points.findIndex((point) => point.period === selectedPeriod);
  const highlightIndex = selectedIndex >= 0 ? selectedIndex : points.length - 1;
  const highlightX = xFor(highlightIndex);

  const sellSegments = buildLineSegments(
    points,
    (point) => point.sellPrice,
    xFor,
    yFor,
  );
  const buybackSegments = buildLineSegments(
    points,
    (point) => point.buybackPrice,
    xFor,
    yFor,
  );

  const chartLabel = `Grafik garis harga jual dan buyback emas 1 gram ${anchor.brandLabel} dari ${formatShortDate(firstDate)} sampai ${formatShortDate(anchor.anchorDate)}. Rincian angka tersedia pada tabel di bawah grafik.`;

  return (
    <figure className="min-w-0 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <figcaption className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold">Pergerakan harga 1 gram</h3>
          <p className="mt-0.5 text-xs text-muted">
            {anchor.brandLabel} · {formatShortDate(firstDate)} –{" "}
            {formatShortDate(anchor.anchorDate)}
          </p>
        </div>

        <ul
          aria-label="Legenda grafik"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted"
        >
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-accent" />
            Harga jual
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-0 w-5 border-t-2 border-dashed border-line-buyback"
            />
            Buyback
          </li>
        </ul>
      </figcaption>

      <div className="mt-4 min-w-0 overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={chartLabel}
          className="h-auto w-full min-w-[520px]"
        >
          <title>{chartLabel}</title>

          {ticks.map((tick) => {
            const y = yFor(tick);
            return (
              <g key={tick}>
                <line
                  x1={MARGIN.left}
                  x2={WIDTH - MARGIN.right}
                  y1={y}
                  y2={y}
                  className="stroke-border"
                  strokeWidth={1}
                />
                <text
                  x={MARGIN.left - 10}
                  y={y}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="fill-muted text-xs font-medium"
                >
                  {formatMillions(tick)}
                </text>
              </g>
            );
          })}

          <line
            x1={highlightX}
            x2={highlightX}
            y1={MARGIN.top}
            y2={MARGIN.top + PLOT_HEIGHT}
            className="stroke-accent"
            strokeOpacity={0.4}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />

          {sellSegments.map((segment, index) => (
            <polyline
              key={`sell-${index}`}
              points={segment}
              fill="none"
              className="stroke-accent"
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {buybackSegments.map((segment, index) => (
            <polyline
              key={`buyback-${index}`}
              points={segment}
              fill="none"
              className="stroke-line-buyback"
              strokeWidth={2}
              strokeDasharray="6 5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {points.map((point, index) => {
            const x = xFor(index);
            const isSelected = point.period === selectedPeriod;
            const isAnchor = point.period === "anchor";
            const emphasized = isSelected || isAnchor;
            const textAnchor =
              index === 0
                ? "start"
                : index === points.length - 1
                  ? "end"
                  : "middle";

            return (
              <g key={point.key}>
                {point.buybackPrice !== null ? (
                  <circle
                    cx={x}
                    cy={yFor(point.buybackPrice)}
                    r={emphasized ? 4.5 : 3.5}
                    className="fill-surface stroke-line-buyback"
                    strokeWidth={2}
                  />
                ) : null}

                {point.sellPrice !== null ? (
                  <>
                    {emphasized ? (
                      <circle
                        cx={x}
                        cy={yFor(point.sellPrice)}
                        r={10}
                        className="fill-accent"
                        opacity={0.18}
                      />
                    ) : null}
                    <circle
                      cx={x}
                      cy={yFor(point.sellPrice)}
                      r={emphasized ? 5.5 : 4.2}
                      className="fill-surface stroke-accent"
                      strokeWidth={2.5}
                    />
                  </>
                ) : null}

                <text
                  x={x}
                  y={HEIGHT - 14}
                  textAnchor={textAnchor}
                  className={
                    emphasized
                      ? "fill-foreground text-xs font-bold"
                      : "fill-muted text-xs font-medium"
                  }
                >
                  {point.xLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

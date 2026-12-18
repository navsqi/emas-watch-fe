import { shiftIsoDate } from "@/lib/format";
import { historyRecords, latestPricePoints } from "./mock-data";
import {
  BENCHMARK_PERIODS,
  BRAND_IDS,
  BRAND_LABELS,
  type BenchmarkAnchor,
  type BenchmarkComparison,
  type BrandId,
  type BrandPricePoint,
  type GoldHistoryRecord,
  type PriceChange,
  type PriceComparisonGroup,
} from "./types";

export type LatestQuery = {
  brand?: BrandId;
  weight?: number;
};

export type CompareQuery = {
  weight?: number;
};

export type BenchmarkQuery = {
  brand?: BrandId;
  date?: string;
};

export function getLatestPrices({ brand, weight }: LatestQuery = {}): BrandPricePoint[] {
  const targetWeight = weight ?? 1;

  return latestPricePoints.filter(
    (point) =>
      point.weightGrams === targetWeight && (brand === undefined || point.brand === brand),
  );
}

export function getPriceComparison({ weight }: CompareQuery = {}): PriceComparisonGroup[] {
  const weights = [...new Set(latestPricePoints.map((point) => point.weightGrams))]
    .filter((value) => weight === undefined || value === weight)
    .sort((a, b) => a - b);

  return weights.map((weightGrams) => {
    const brands: Record<BrandId, BrandPricePoint | null> = {
      antam: null,
      galeri24: null,
      ubs: null,
    };

    for (const point of latestPricePoints) {
      if (point.weightGrams === weightGrams) {
        brands[point.brand] = point;
      }
    }

    return { weightGrams, brands };
  });
}

function getBrandHistory(brand: BrandId): GoldHistoryRecord[] {
  return historyRecords
    .filter((record) => record.brand === brand && record.weightGrams === 1)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function roundPercentage(value: number): number {
  return Math.round(value * 100) / 100;
}

function buildPriceChange(
  currentPrice: number | null,
  comparisonPrice: number | null,
): PriceChange {
  if (comparisonPrice === null) {
    return { comparisonPrice: null, change: null, percentage: null };
  }

  if (currentPrice === null) {
    return { comparisonPrice, change: null, percentage: null };
  }

  const change = currentPrice - comparisonPrice;
  const percentage =
    comparisonPrice === 0 ? null : roundPercentage((change / comparisonPrice) * 100);

  return { comparisonPrice, change, percentage };
}

export function getBenchmarks({ brand, date }: BenchmarkQuery = {}): BenchmarkAnchor[] {
  const brands = brand === undefined ? BRAND_IDS : [brand];
  const anchors: BenchmarkAnchor[] = [];

  for (const currentBrand of brands) {
    const records = getBrandHistory(currentBrand);
    const anchorRecord = [...records]
      .reverse()
      .find((record) => date === undefined || record.date <= date);

    if (!anchorRecord) {
      continue;
    }

    const comparisons: BenchmarkComparison[] = BENCHMARK_PERIODS.map(
      ({ period, label, days }) => {
        const targetDate = shiftIsoDate(anchorRecord.date, -days);
        const comparisonRecord = [...records]
          .reverse()
          .find((record) => record.date <= targetDate);

        return {
          period,
          label,
          days,
          targetDate,
          comparisonDate: comparisonRecord?.date ?? targetDate,
          sellPrice: buildPriceChange(
            anchorRecord.sellPrice,
            comparisonRecord?.sellPrice ?? null,
          ),
          buybackPrice: buildPriceChange(
            anchorRecord.buybackPrice,
            comparisonRecord?.buybackPrice ?? null,
          ),
        };
      },
    );

    anchors.push({
      brand: currentBrand,
      brandLabel: BRAND_LABELS[currentBrand],
      weightGrams: 1,
      anchorDate: anchorRecord.date,
      sellPrice: anchorRecord.sellPrice,
      buybackPrice: anchorRecord.buybackPrice,
      comparisons,
    });
  }

  return anchors;
}

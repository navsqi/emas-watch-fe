export const BRAND_IDS = ["antam", "galeri24", "ubs"] as const;
export type BrandId = (typeof BRAND_IDS)[number];

export const BRAND_LABELS: Record<BrandId, string> = {
  antam: "ANTAM",
  galeri24: "GALERI 24",
  ubs: "UBS",
};

export const BRAND_MONOGRAMS: Record<BrandId, string> = {
  antam: "A",
  galeri24: "G24",
  ubs: "UBS",
};

export const PERIOD_IDS = ["1d", "1w", "1m", "2m", "3m"] as const;
export type PeriodId = (typeof PERIOD_IDS)[number];

export type PeriodDefinition = {
  period: PeriodId;
  label: string;
  days: number;
};

export const BENCHMARK_PERIODS: readonly PeriodDefinition[] = [
  { period: "1d", label: "1 hari", days: 1 },
  { period: "1w", label: "1 minggu", days: 7 },
  { period: "1m", label: "1 bulan", days: 30 },
  { period: "2m", label: "2 bulan", days: 60 },
  { period: "3m", label: "3 bulan", days: 90 },
];

export const API_SOURCE = "galeri24.co.id";
export const API_CURRENCY = "IDR" as const;

export type PriceMeta = {
  source: string;
  currency: typeof API_CURRENCY;
  count: number;
};

export type ApiSuccess<T> = {
  success: true;
  meta: PriceMeta;
  data: T;
};

export type ApiErrorDetail = {
  field: string;
  message: string;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
  requestId: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export type BrandPricePoint = {
  brand: BrandId;
  brandLabel: string;
  weightGrams: number;
  sellPrice: number;
  buybackPrice: number;
  spread: number;
  sellPricePerGram: number;
  buybackPricePerGram: number;
  isAvailable: boolean;
  sourceUpdatedDate: string;
  sourceUpdatedLabel: string;
  scrapedAt: string;
};

export type PriceComparisonGroup = {
  weightGrams: number;
  brands: Record<BrandId, BrandPricePoint | null>;
};

export type PriceChange = {
  comparisonPrice: number | null;
  change: number | null;
  percentage: number | null;
};

export type BenchmarkComparison = {
  period: PeriodId;
  label: string;
  days: number;
  targetDate: string;
  comparisonDate: string;
  sellPrice: PriceChange;
  buybackPrice: PriceChange;
};

export type BenchmarkAnchor = {
  brand: BrandId;
  brandLabel: string;
  weightGrams: 1;
  anchorDate: string;
  sellPrice: number | null;
  buybackPrice: number | null;
  comparisons: BenchmarkComparison[];
};

export type GoldHistoryRecord = {
  brand: BrandId;
  weightGrams: 1;
  date: string;
  sellPrice: number;
  buybackPrice: number;
};

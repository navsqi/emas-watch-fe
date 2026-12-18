import { formatLongDate } from "@/lib/format";
import {
  BRAND_IDS,
  BRAND_LABELS,
  type BrandId,
  type BrandPricePoint,
  type GoldHistoryRecord,
} from "./types";

export const LATEST_SNAPSHOT_DATE = "2026-12-18";
const SCRAPED_AT = "2026-12-18T07:07:27.863Z";

type PriceRow = readonly [weightGrams: number, sellPrice: number, buybackPrice: number];
type HistoryRow = readonly [date: string, sellPrice: number, buybackPrice: number];

const PRICE_TABLE: Record<BrandId, readonly PriceRow[]> = {
  antam: [
    [0.5, 1_310_000, 1_070_000],
    [1, 2_511_000, 2_191_000],
    [2, 5_008_000, 4_376_000],
    [3, 7_408_000, 6_527_000],
    [5, 12_460_000, 10_900_000],
    [10, 24_800_000, 21_800_000],
    [25, 61_750_000, 54_450_000],
    [50, 123_100_000, 108_800_000],
    [100, 245_500_000, 217_500_000],
    [250, 612_000_000, 543_500_000],
    [500, 1_220_000_000, 1_086_500_000],
  ],
  galeri24: [
    [0.5, 1_235_000, 1_095_000],
    [1, 2_353_000, 2_215_000],
    [2, 4_700_000, 4_426_000],
    [5, 11_700_000, 11_050_000],
    [10, 23_350_000, 22_080_000],
    [25, 58_250_000, 55_150_000],
    [50, 116_250_000, 110_200_000],
    [100, 232_000_000, 220_200_000],
    [250, 578_750_000, 550_000_000],
    [500, 1_155_000_000, 1_099_000_000],
    [1000, 2_300_000_000, 2_195_000_000],
  ],
  ubs: [
    [0.5, 1_245_000, 1_090_000],
    [1, 2_375_000, 2_191_000],
    [2, 4_736_000, 4_376_000],
    [5, 11_800_000, 10_920_000],
    [10, 23_550_000, 21_820_000],
    [25, 58_750_000, 54_500_000],
    [50, 117_250_000, 108_900_000],
    [100, 234_000_000, 217_600_000],
    [500, 1_165_000_000, 1_086_000_000],
  ],
};

function buildPricePoint(
  brand: BrandId,
  [weightGrams, sellPrice, buybackPrice]: PriceRow,
): BrandPricePoint {
  return {
    brand,
    brandLabel: BRAND_LABELS[brand],
    weightGrams,
    sellPrice,
    buybackPrice,
    spread: sellPrice - buybackPrice,
    sellPricePerGram: Math.round(sellPrice / weightGrams),
    buybackPricePerGram: Math.round(buybackPrice / weightGrams),
    isAvailable: true,
    sourceUpdatedDate: LATEST_SNAPSHOT_DATE,
    sourceUpdatedLabel: `Diperbarui ${formatLongDate(LATEST_SNAPSHOT_DATE)}`,
    scrapedAt: SCRAPED_AT,
  };
}

export const latestPricePoints: BrandPricePoint[] = BRAND_IDS.flatMap((brand) =>
  PRICE_TABLE[brand].map((row) => buildPricePoint(brand, row)),
);

const HISTORY_TABLE: Record<BrandId, readonly HistoryRow[]> = {
  antam: [
    ["2026-09-01", 2_300_000, 2_010_000],
    ["2026-09-19", 2_330_000, 2_030_000],
    ["2026-10-01", 2_385_000, 2_078_000],
    ["2026-10-19", 2_405_000, 2_096_000],
    ["2026-11-01", 2_425_000, 2_115_000],
    ["2026-11-16", 2_440_000, 2_128_000],
    ["2026-12-01", 2_460_000, 2_146_000],
    ["2026-12-11", 2_475_000, 2_160_000],
    ["2026-12-17", 2_499_000, 2_183_000],
    ["2026-12-18", 2_511_000, 2_191_000],
  ],
  galeri24: [
    ["2026-09-01", 2_226_000, 2_094_000],
    ["2026-09-19", 2_242_000, 2_108_000],
    ["2026-10-01", 2_268_000, 2_132_000],
    ["2026-10-19", 2_290_000, 2_152_000],
    ["2026-11-01", 2_304_000, 2_166_000],
    ["2026-11-18", 2_318_000, 2_180_000],
    ["2026-12-01", 2_330_000, 2_193_000],
    ["2026-12-11", 2_336_000, 2_198_000],
    ["2026-12-17", 2_356_000, 2_217_000],
    ["2026-12-18", 2_353_000, 2_215_000],
  ],
  ubs: [
    ["2026-09-01", 2_245_000, 2_056_000],
    ["2026-09-19", 2_260_000, 2_070_000],
    ["2026-10-01", 2_283_000, 2_094_000],
    ["2026-10-19", 2_302_000, 2_118_000],
    ["2026-11-01", 2_318_000, 2_132_000],
    ["2026-11-18", 2_333_000, 2_148_000],
    ["2026-12-01", 2_346_000, 2_161_000],
    ["2026-12-11", 2_356_000, 2_170_000],
    ["2026-12-17", 2_372_000, 2_188_000],
    ["2026-12-18", 2_375_000, 2_191_000],
  ],
};

export const historyRecords: GoldHistoryRecord[] = BRAND_IDS.flatMap((brand) =>
  HISTORY_TABLE[brand].map(([date, sellPrice, buybackPrice]) => ({
    brand,
    weightGrams: 1 as const,
    date,
    sellPrice,
    buybackPrice,
  })),
);

"use client";

import { useId, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { InfoIcon } from "@/components/ui/icons";
import { formatRupiah, formatShortDate, formatWeight } from "@/lib/format";
import {
  BRAND_IDS,
  BRAND_LABELS,
  type BrandId,
  type BrandPricePoint,
} from "@/lib/prices/types";

type GoldCalculatorProps = {
  prices: BrandPricePoint[];
};

type PriceType = "sell" | "buyback";

const WEIGHT_PRESETS = [0.5, 1, 2, 5, 10] as const;

const PROVIDER_OPTIONS = BRAND_IDS.map((brand) => ({
  value: brand,
  label: BRAND_LABELS[brand],
}));

const PRICE_TYPE_OPTIONS: readonly { value: PriceType; label: string }[] = [
  { value: "sell", label: "Harga Jual" },
  { value: "buyback", label: "Buyback" },
];

function parseWeightInput(input: string): number {
  const normalized = input.trim().replace(",", ".");
  if (normalized === "") return Number.NaN;
  return Number(normalized);
}

export function GoldCalculator({ prices }: GoldCalculatorProps) {
  const [brand, setBrand] = useState<BrandId>("antam");
  const [priceType, setPriceType] = useState<PriceType>("sell");
  const [weightInput, setWeightInput] = useState("1");

  const weightFieldId = useId();
  const hintId = `${weightFieldId}-hint`;
  const errorId = `${weightFieldId}-error`;

  const selected = prices.find((price) => price.brand === brand) ?? prices[0];

  if (!selected) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
        Data harga belum tersedia untuk kalkulator.
      </div>
    );
  }

  const parsedWeight = parseWeightInput(weightInput);
  let weightError: string | null = null;

  if (Number.isNaN(parsedWeight)) {
    weightError =
      weightInput.trim() === ""
        ? "Masukkan berat emas dalam gram."
        : "Berat harus berupa angka yang valid, contoh 0,5 atau 1,5.";
  } else if (!Number.isFinite(parsedWeight) || parsedWeight <= 0) {
    weightError = "Berat harus lebih dari 0 gram.";
  } else if (parsedWeight > 10_000) {
    weightError = "Berat maksimal 10.000 gram.";
  }

  const weight = weightError ? null : parsedWeight;
  const pricePerGram =
    priceType === "sell" ? selected.sellPricePerGram : selected.buybackPricePerGram;
  const estimate = weight !== null ? Math.round(weight * pricePerGram) : null;

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="space-y-6">
          <SegmentedControl
            label="Provider"
            value={brand}
            options={PROVIDER_OPTIONS}
            onChange={(nextBrand) => setBrand(nextBrand)}
          />

          <div>
            <SegmentedControl
              label="Jenis harga"
              value={priceType}
              options={PRICE_TYPE_OPTIONS}
              onChange={(nextType) => setPriceType(nextType)}
            />
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Harga jual untuk estimasi saat membeli emas; buyback untuk estimasi
              saat menjual kembali.
            </p>
          </div>

          <div>
            <label
              htmlFor={weightFieldId}
              className="block text-xs font-semibold uppercase tracking-wider text-muted"
            >
              Berat emas (gram)
            </label>
            <div className="relative mt-2">
              <input
                id={weightFieldId}
                name="weight"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={weightInput}
                onChange={(event) => setWeightInput(event.target.value)}
                aria-invalid={weightError ? true : undefined}
                aria-describedby={
                  weightError ? `${hintId} ${errorId}` : hintId
                }
                placeholder="1"
                className="h-12 w-full rounded-xl border border-border bg-background px-4 pr-16 text-base font-semibold tabular-nums transition-colors placeholder:text-muted/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-invalid:border-loss"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-muted"
              >
                gram
              </span>
            </div>
            <p id={hintId} className="mt-2 text-xs text-muted">
              Gunakan titik atau koma untuk desimal, contoh 0,5 atau 1,5.
            </p>
            {weightError ? (
              <p
                id={errorId}
                role="alert"
                className="mt-2 text-sm font-medium text-loss"
              >
                {weightError}
              </p>
            ) : null}

            <div className="mt-4">
              <p className="text-xs font-medium text-muted">Pilih cepat</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {WEIGHT_PRESETS.map((preset) => {
                  const isActive = weight !== null && weight === preset;

                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        setWeightInput(preset === 0.5 ? "0,5" : String(preset))
                      }
                      aria-pressed={isActive}
                      className="min-h-11 rounded-lg border border-border bg-surface px-3.5 text-sm font-semibold text-muted tabular-nums transition-colors hover:border-accent/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent"
                    >
                      {preset === 0.5 ? "0,5 g" : `${preset} g`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col overflow-hidden rounded-2xl border border-accent/40 bg-gradient-to-br from-accent-soft via-surface to-surface p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            Estimasi total
          </p>
          <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted">
            {selected.brandLabel}
          </span>
        </div>

        <p
          className="mt-3 text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl"
          aria-live="polite"
          aria-atomic="true"
        >
          {estimate !== null ? formatRupiah(estimate) : "—"}
        </p>

        {weight !== null ? (
          <p className="mt-2 text-sm text-muted tabular-nums">
            {formatWeight(weight)} × {formatRupiah(pricePerGram)} per gram
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted">
            Perbaiki input berat untuk melihat estimasi.
          </p>
        )}

        <dl className="mt-6 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Provider</dt>
            <dd className="mt-0.5 font-semibold">{selected.brandLabel}</dd>
          </div>
          <div>
            <dt className="text-muted">Jenis harga</dt>
            <dd className="mt-0.5 font-semibold">
              {priceType === "sell" ? "Harga jual" : "Buyback"}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Harga per gram</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">
              {formatRupiah(pricePerGram)}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Berat</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">
              {weight !== null ? formatWeight(weight) : "—"}
            </dd>
          </div>
        </dl>

        <p className="mt-5 flex items-start gap-1.5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
          <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
          Estimasi menggunakan harga {priceType === "sell" ? "jual" : "buyback"} 1
          gram terbaru {selected.brandLabel} per{" "}
          {formatShortDate(selected.sourceUpdatedDate)}. Harga transaksi aktual
          dapat berbeda.
        </p>
      </div>
    </div>
  );
}

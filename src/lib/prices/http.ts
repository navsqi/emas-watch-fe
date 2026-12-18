import {
  BRAND_IDS,
  type ApiError,
  type ApiErrorDetail,
  type ApiSuccess,
  type BrandId,
} from "./types";
import { API_CURRENCY, API_SOURCE } from "./types";

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; details: ApiErrorDetail[] };

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isValidIsoDate(value: string): boolean {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function parseOptionalBrand(params: URLSearchParams): ValidationResult<BrandId | undefined> {
  const values = params.getAll("brand");
  if (values.length === 0) return { ok: true, value: undefined };

  if (values.length > 1) {
    return {
      ok: false,
      details: [{ field: "brand", message: "Parameter 'brand' must not be repeated" }],
    };
  }

  const [value] = values;
  if (!(BRAND_IDS as readonly string[]).includes(value)) {
    return {
      ok: false,
      details: [{ field: "brand", message: "Expected 'antam' | 'galeri24' | 'ubs'" }],
    };
  }

  return { ok: true, value: value as BrandId };
}

function parseOptionalWeight(params: URLSearchParams): ValidationResult<number | undefined> {
  const values = params.getAll("weight");
  if (values.length === 0) return { ok: true, value: undefined };

  if (values.length > 1) {
    return {
      ok: false,
      details: [{ field: "weight", message: "Parameter 'weight' must not be repeated" }],
    };
  }

  const [raw] = values;
  const parsed = raw.trim() === "" ? Number.NaN : Number(raw);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return {
      ok: false,
      details: [
        {
          field: "weight",
          message: "Expected a positive number, e.g. 0.5, 1, 5, 100",
        },
      ],
    };
  }

  return { ok: true, value: parsed };
}

function parseOptionalDate(params: URLSearchParams): ValidationResult<string | undefined> {
  const values = params.getAll("date");
  if (values.length === 0) return { ok: true, value: undefined };

  if (values.length > 1) {
    return {
      ok: false,
      details: [{ field: "date", message: "Parameter 'date' must not be repeated" }],
    };
  }

  const [value] = values;
  if (!isValidIsoDate(value)) {
    return {
      ok: false,
      details: [
        { field: "date", message: "Expected a valid date in YYYY-MM-DD format" },
      ],
    };
  }

  return { ok: true, value };
}

function collectDetails(
  results: readonly ValidationResult<unknown>[],
): ApiErrorDetail[] {
  return results.flatMap((result) => (result.ok ? [] : result.details));
}

export function parseLatestQuery(
  params: URLSearchParams,
): ValidationResult<{ brand?: BrandId; weight?: number }> {
  const brand = parseOptionalBrand(params);
  const weight = parseOptionalWeight(params);
  const details = collectDetails([brand, weight]);

  if (details.length > 0 || !brand.ok || !weight.ok) {
    return { ok: false, details };
  }

  return { ok: true, value: { brand: brand.value, weight: weight.value } };
}

export function parseCompareQuery(
  params: URLSearchParams,
): ValidationResult<{ weight?: number }> {
  const weight = parseOptionalWeight(params);
  if (!weight.ok) return { ok: false, details: weight.details };
  return { ok: true, value: { weight: weight.value } };
}

export function parseBenchmarkQuery(
  params: URLSearchParams,
): ValidationResult<{ brand?: BrandId; date?: string }> {
  const brand = parseOptionalBrand(params);
  const date = parseOptionalDate(params);
  const details = collectDetails([brand, date]);

  if (details.length > 0 || !brand.ok || !date.ok) {
    return { ok: false, details };
  }

  return { ok: true, value: { brand: brand.value, date: date.value } };
}

export function buildSuccess<T>(data: T[]): ApiSuccess<T[]> {
  return {
    success: true,
    meta: {
      source: API_SOURCE,
      currency: API_CURRENCY,
      count: data.length,
    },
    data,
  };
}

export function buildValidationError(
  details: ApiErrorDetail[],
  requestId: string,
): ApiError {
  return {
    success: false,
    error: {
      code: "VALIDATION_ERROR",
      message: "Invalid query parameter",
      details,
    },
    requestId,
  };
}

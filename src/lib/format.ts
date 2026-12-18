const numberFormatter = new Intl.NumberFormat("id-ID");
const percentFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const decimalFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 4,
});
const millionFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

const MONTH_SHORT_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

type IsoDateParts = {
  year: number;
  monthIndex: number;
  day: number;
  weekday: number;
};

function parseIsoDate(isoDate: string): IsoDateParts {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return {
    year,
    monthIndex: month - 1,
    day,
    weekday: date.getUTCDay(),
  };
}

export function formatRupiah(value: number): string {
  const sign = value < 0 ? "−" : "";
  return `${sign}Rp ${numberFormatter.format(Math.abs(Math.round(value)))}`;
}

export function formatSignedRupiah(value: number | null): string {
  if (value === null) return "—";
  if (value === 0) return "Rp 0";
  const sign = value > 0 ? "+" : "−";
  return `${sign}Rp ${numberFormatter.format(Math.abs(Math.round(value)))}`;
}

export function formatSignedPercent(value: number | null): string {
  if (value === null) return "—";
  if (value === 0) return "0,00%";
  const sign = value > 0 ? "+" : "−";
  return `${sign}${percentFormatter.format(Math.abs(value))}%`;
}

export function formatWeight(grams: number): string {
  return `${decimalFormatter.format(grams)} gram`;
}

export function formatCompactWeight(grams: number): string {
  return `${decimalFormatter.format(grams)} g`;
}

export function formatLongDate(isoDate: string): string {
  const { year, monthIndex, day, weekday } = parseIsoDate(isoDate);
  return `${DAY_NAMES[weekday]}, ${day} ${MONTH_NAMES[monthIndex]} ${year}`;
}

export function formatShortDate(isoDate: string): string {
  const { year, monthIndex, day } = parseIsoDate(isoDate);
  return `${day} ${MONTH_SHORT_NAMES[monthIndex]} ${year}`;
}

export function formatDayMonth(isoDate: string): string {
  const { monthIndex, day } = parseIsoDate(isoDate);
  return `${day} ${MONTH_SHORT_NAMES[monthIndex]}`;
}

export function formatMillions(value: number): string {
  return `${millionFormatter.format(value / 1_000_000)} jt`;
}

export function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day + deltaDays));
  const shiftedYear = shifted.getUTCFullYear();
  const shiftedMonth = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const shiftedDay = String(shifted.getUTCDate()).padStart(2, "0");
  return `${shiftedYear}-${shiftedMonth}-${shiftedDay}`;
}

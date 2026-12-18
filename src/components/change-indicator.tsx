import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "@/components/ui/icons";
import { formatSignedPercent } from "@/lib/format";

type ChangeIndicatorProps = {
  change: number | null;
  percentage: number | null;
  className?: string;
};

export function ChangeIndicator({
  change,
  percentage,
  className = "",
}: ChangeIndicatorProps) {
  if (change === null || percentage === null) {
    return <span className={`text-muted ${className}`}>—</span>;
  }

  const direction = change > 0 ? "up" : change < 0 ? "down" : "flat";
  const Icon =
    direction === "up"
      ? ArrowUpRightIcon
      : direction === "down"
        ? ArrowDownRightIcon
        : MinusIcon;
  const tone =
    direction === "up"
      ? "text-gain"
      : direction === "down"
        ? "text-loss"
        : "text-muted";
  const directionLabel =
    direction === "up"
      ? "Naik"
      : direction === "down"
        ? "Turun"
        : "Tidak berubah";

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold tabular-nums ${tone} ${className}`}
    >
      <Icon className="size-4 shrink-0" />
      <span className="sr-only">{directionLabel} </span>
      <span>{formatSignedPercent(percentage)}</span>
    </span>
  );
}

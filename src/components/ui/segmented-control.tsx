"use client";

import { useId } from "react";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  const labelId = useId();

  return (
    <div>
      <p
        id={labelId}
        className="text-xs font-semibold uppercase tracking-wider text-muted"
      >
        {label}
      </p>
      <div
        role="group"
        aria-labelledby={labelId}
        className="mt-2 inline-flex flex-wrap gap-1 rounded-xl bg-surface-2 p-1"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className="min-h-11 rounded-lg px-3.5 text-sm font-semibold text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:bg-accent aria-pressed:text-on-accent sm:px-4"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

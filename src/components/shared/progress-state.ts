export interface ProgressInput {
  value?: number;
  minValue?: number;
  maxValue?: number;
  isIndeterminate?: boolean;
  valueLabel?: string;
  formatOptions?: Intl.NumberFormatOptions;
}

export interface ProgressState {
  value: number;
  minValue: number;
  maxValue: number;
  percentage: number;
  valueText: string | undefined;
  isIndeterminate: boolean;
}

/** Mirrors React Aria progress semantics: clamped value, filled percentage, and formatted text. */
export function resolveProgress({
  value = 0,
  minValue = 0,
  maxValue = 100,
  isIndeterminate = false,
  valueLabel,
  formatOptions = { style: 'percent' },
}: ProgressInput): ProgressState {
  const clamped = Math.min(Math.max(value, minValue), maxValue);
  const range = maxValue - minValue;
  const fraction = range > 0 ? (clamped - minValue) / range : 0;
  const formatted = isIndeterminate
    ? undefined
    : new Intl.NumberFormat(undefined, formatOptions).format(
        formatOptions.style === 'percent' ? fraction : clamped
      );
  return {
    value: clamped,
    minValue,
    maxValue,
    percentage: fraction * 100,
    valueText: isIndeterminate ? undefined : (valueLabel ?? formatted),
    isIndeterminate,
  };
}

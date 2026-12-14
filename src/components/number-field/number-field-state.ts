export interface NumberFieldOptions {
  minValue?: number;
  maxValue?: number;
  step?: number;
  formatOptions?: Intl.NumberFormatOptions;
  locale?: string;
}

const decimals = (value: number) => {
  const [mantissa = '', exponent = '0'] = String(value).split('e');
  return Math.max(0, (mantissa.split('.')[1]?.length ?? 0) - Number(exponent));
};
const round = (value: number, precision: number) => Number(value.toFixed(Math.min(precision, 100)));

/** Percent fields step by one percent unless a step is given. */
function resolveStep({ step, formatOptions }: NumberFieldOptions) {
  return step ?? (formatOptions?.style === 'percent' ? 0.01 : 1);
}

/** Keeps a value in range and, when a step is given, on the nearest step from the minimum. */
export function normalizeNumber(value: number, options: NumberFieldOptions): number {
  if (Number.isNaN(value)) return value;
  const { minValue = -Infinity, maxValue = Infinity, step } = options;
  const clamped = Math.min(maxValue, Math.max(minValue, value));
  if (step === undefined) return clamped;
  const origin = Number.isFinite(minValue) ? minValue : 0;
  const precision = Math.max(decimals(step), decimals(origin));
  // Halves round away from the origin. The fixed digits absorb noise such as 0.3 / 0.1.
  const steps = (clamped - origin) / step;
  const nearest = Math.sign(steps) * Math.round(Number(Math.abs(steps).toFixed(9)));
  const snapped = round(origin + nearest * step, precision);
  if (snapped > maxValue) {
    return round(origin + Math.floor((maxValue - origin) / step) * step, precision);
  }
  return Math.max(minValue, snapped);
}

/**
 * Moves one step. An empty field starts at the near bound, or at zero, and a value between steps
 * first moves to the next step in the pressed direction, as in React Stately.
 */
export function stepNumber(value: number, direction: 1 | -1, options: NumberFieldOptions): number {
  const { minValue, maxValue } = options;
  const step = resolveStep(options);
  const snap = (next: number) => normalizeNumber(next, { ...options, step });
  if (Number.isNaN(value)) return snap((direction === 1 ? minValue : maxValue) ?? 0);
  const nearest = snap(value);
  if ((nearest - value) * direction > 0) return nearest;
  return snap(round(value + direction * step, Math.max(decimals(step), decimals(value))));
}

export function canStep(value: number, direction: 1 | -1, options: NumberFieldOptions): boolean {
  return Number.isNaN(value) || stepNumber(value, direction, options) !== value;
}

export function formatNumber(value: number, { locale, formatOptions }: NumberFieldOptions): string {
  return Number.isNaN(value) ? '' : new Intl.NumberFormat(locale, formatOptions).format(value);
}

/** Reads localized digits and separators back into a number. Returns NaN for empty or invalid text. */
export function parseNumber(text: string, { locale, formatOptions }: NumberFieldOptions): number {
  const plain = new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 1 });
  const digits = new Map(
    Array.from({ length: 10 }, (_, digit) => [plain.format(digit), String(digit)] as const)
  );
  const decimal = Array.from(plain.format(1.5)).find((character) => !digits.has(character)) ?? '.';
  let result = '';
  let isNegative = false;
  for (const character of text.trim()) {
    const digit = digits.get(character) ?? (/[0-9]/.test(character) ? character : undefined);
    if (digit !== undefined) result += digit;
    else if (character === decimal && !result.includes('.')) result += '.';
    else if (/[-−(]/.test(character) && result === '') isNegative = true;
  }
  if (!/[0-9]/.test(result)) return NaN;
  const value = Number(result) * (isNegative ? -1 : 1);
  return formatOptions?.style === 'percent' ? round(value / 100, decimals(value) + 2) : value;
}

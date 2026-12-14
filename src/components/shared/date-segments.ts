import {
  CalendarDate,
  CalendarDateTime,
  Time,
  toCalendarDateTime,
  ZonedDateTime,
  type DateFormatter,
} from '@internationalized/date';

import type { DateValue } from './calendar-state.js';

export type TimeValue = Time | CalendarDateTime | ZonedDateTime;
export type FieldValue = DateValue | Time;
export type Granularity = 'day' | 'hour' | 'minute' | 'second';
export type SegmentType = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second' | 'dayPeriod';
/** Typed parts of a value. Hours use the displayed clock; dayPeriod is 0 for AM and 1 for PM. */
export type SegmentDraft = Partial<Record<SegmentType, number>>;
export interface LayoutSegment {
  type: SegmentType | 'literal';
  text: string;
}

const EDITABLE: readonly string[] = [
  'year',
  'month',
  'day',
  'hour',
  'minute',
  'second',
  'dayPeriod',
];
const isEditable = (type: string): type is SegmentType => EDITABLE.includes(type);

/** Order and separators of a locale's fields, taken from a formatted sample date. */
export function segmentLayout(formatter: DateFormatter): LayoutSegment[] {
  return formatter.formatToParts(new Date(2024, 10, 22, 13, 45, 30)).map(({ type, value }) => ({
    type: isEditable(type) ? type : 'literal',
    text: value,
  }));
}

/** Formatter options for the requested precision. */
export function segmentOptions(
  kind: 'date' | 'time',
  granularity: Granularity,
  hourCycle?: 12 | 24
): Intl.DateTimeFormatOptions {
  const hasTime = kind === 'time' || granularity !== 'day';
  return {
    ...(kind === 'date' ? { year: 'numeric', month: 'numeric', day: 'numeric' } : {}),
    ...(hasTime ? { hour: 'numeric' } : {}),
    ...(hasTime && granularity !== 'hour' ? { minute: '2-digit' } : {}),
    ...(granularity === 'second' ? { second: '2-digit' } : {}),
    ...(hasTime && hourCycle ? { hour12: hourCycle === 12 } : {}),
  };
}

export function draftFromValue(value: FieldValue | null, isTwelveHour: boolean): SegmentDraft {
  if (!value) return {};
  const draft: SegmentDraft = {};
  if ('year' in value)
    Object.assign(draft, { year: value.year, month: value.month, day: value.day });
  if ('hour' in value) {
    Object.assign(draft, {
      hour: isTwelveHour ? value.hour % 12 || 12 : value.hour,
      minute: value.minute,
      second: value.second,
      ...(isTwelveHour ? { dayPeriod: value.hour < 12 ? 0 : 1 } : {}),
    });
  }
  return draft;
}

export function isDraftEmpty(draft: SegmentDraft, types: readonly SegmentType[]) {
  return types.every((type) => draft[type] === undefined);
}

export function isDraftComplete(draft: SegmentDraft, types: readonly SegmentType[]) {
  return types.every((type) => draft[type] !== undefined);
}

function draftHour({ hour = 0, dayPeriod }: SegmentDraft) {
  return dayPeriod === undefined ? hour : (hour % 12) + dayPeriod * 12;
}

/** Builds a value from a complete draft. Days past the end of a month move back to its last day. */
export function valueFromDraft(
  draft: SegmentDraft,
  kind: 'date' | 'time',
  granularity: Granularity,
  base: FieldValue | null
): FieldValue {
  const time = { hour: draftHour(draft), minute: draft.minute ?? 0, second: draft.second ?? 0 };
  if (kind === 'time') {
    if (base && 'year' in base && 'hour' in base) return base.set(time);
    return new Time(time.hour, time.minute, time.second);
  }
  const date = { year: draft.year ?? 1, month: draft.month ?? 1, day: draft.day ?? 1 };
  if (base && 'year' in base) {
    const moved = base.set(date);
    return 'hour' in moved && granularity !== 'day' ? moved.set(time) : moved;
  }
  const result = new CalendarDate(date.year, date.month, date.day);
  return granularity === 'day'
    ? result
    : new CalendarDateTime(
        result.year,
        result.month,
        result.day,
        time.hour,
        time.minute,
        time.second
      );
}

/** False for a typed date such as February 30, which waits for blur before it is corrected. */
export function matchesDraft(value: FieldValue, draft: SegmentDraft) {
  return (
    !('year' in value) ||
    (value.year === draft.year && value.month === draft.month && value.day === draft.day)
  );
}

export function segmentLimits(type: SegmentType, isTwelveHour: boolean) {
  switch (type) {
    case 'year':
      return { min: 1, max: 9999 };
    case 'month':
      return { min: 1, max: 12 };
    case 'day':
      return { min: 1, max: 31 };
    case 'hour':
      return isTwelveHour ? { min: 1, max: 12 } : { min: 0, max: 23 };
    case 'dayPeriod':
      return { min: 0, max: 1 };
    default:
      return { min: 0, max: 59 };
  }
}

/** Moves one step and wraps at the limits. An empty segment starts from the current date or time. */
export function stepSegment(
  current: number | undefined,
  type: SegmentType,
  direction: 1 | -1,
  isTwelveHour: boolean,
  now: SegmentDraft
) {
  const { min, max } = segmentLimits(type, isTwelveHour);
  if (current === undefined) return now[type] ?? min;
  const next = current + direction;
  if (next > max) return min;
  return next < min ? max : next;
}

/** Reads typed digits. Typing is finished once another digit could not be valid. */
export function readDigits(type: SegmentType, text: string, isTwelveHour: boolean) {
  const { min, max } = segmentLimits(type, isTwelveHour);
  const digits = text.replace(/\D/g, '').slice(0, String(max).length);
  if (digits === '') return { value: undefined, isFinished: false };
  const typed = Number(digits);
  // An impossible pair such as 45 for a month starts over from its last digit.
  const value = typed > max ? Number(digits.slice(-1)) : typed;
  const isFinished = value * 10 > max || digits.length >= String(max).length;
  return { value: value < min ? undefined : value, isFinished: isFinished && value >= min };
}

export function segmentText(type: SegmentType, value: number, hasLeadingZeros: boolean) {
  const isPadded = type === 'minute' || type === 'second' || (hasLeadingZeros && type !== 'year');
  return isPadded ? String(value).padStart(2, '0') : String(value);
}

export const SEGMENT_PLACEHOLDERS: Record<SegmentType, string> = {
  year: 'yyyy',
  month: 'mm',
  day: 'dd',
  hour: '––',
  minute: '––',
  second: '––',
  dayPeriod: 'AM',
};

/** Adds a midnight time when a picked day has to carry one. */
export function withTimeFor(value: DateValue, granularity: Granularity | undefined): DateValue {
  if ('hour' in value || granularity === undefined || granularity === 'day') return value;
  return toCalendarDateTime(value);
}

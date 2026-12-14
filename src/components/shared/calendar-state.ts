import {
  endOfMonth,
  getWeeksInMonth,
  isSameDay,
  startOfMonth,
  startOfWeek,
  toCalendar,
  toCalendarDate,
  type CalendarDate,
  type CalendarDateTime,
  type ZonedDateTime,
} from '@internationalized/date';

export type DateValue = CalendarDate | CalendarDateTime | ZonedDateTime;
export type FirstDayOfWeek = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';
export interface DateRange {
  start: DateValue;
  end: DateValue;
}

/** Stable across equivalent range objects recreated by a controlled parent. */
export function rangeValueKey(value: DateRange | null): string {
  return JSON.stringify(
    value &&
      [value.start, value.end].map((date) => [date.calendar.identifier, date.era, date.toString()])
  );
}

/** Full weeks covering a month, including the neighboring days that complete them. */
export function monthWeeks(
  month: CalendarDate,
  locale: string,
  firstDayOfWeek?: FirstDayOfWeek
): CalendarDate[][] {
  const first = startOfWeek(startOfMonth(month), locale, firstDayOfWeek);
  return Array.from({ length: getWeeksInMonth(month, locale, firstDayOfWeek) }, (_week, week) =>
    Array.from({ length: 7 }, (_day, day) => first.add({ days: week * 7 + day }))
  );
}

export function isOutOfRange(date: DateValue, minValue?: DateValue, maxValue?: DateValue) {
  const day = toCalendarDate(date);
  return (
    (minValue !== undefined && day.compare(toCalendarDate(minValue)) < 0) ||
    (maxValue !== undefined && day.compare(toCalendarDate(maxValue)) > 0)
  );
}

export function clampDate(date: CalendarDate, minValue?: DateValue, maxValue?: DateValue) {
  if (minValue && date.compare(toCalendarDate(minValue)) < 0) return toCalendarDate(minValue);
  if (maxValue && date.compare(toCalendarDate(maxValue)) > 0) return toCalendarDate(maxValue);
  return date;
}

/** Puts a picked day into the current value so its time, zone, and calendar survive. */
export function replaceDay(value: DateValue | null, day: CalendarDate): DateValue {
  if (!value) return day;
  const { era, year, month, day: date } = toCalendar(day, value.calendar);
  return value.set({ era, year, month, day: date });
}

export function orderRange(a: CalendarDate, b: CalendarDate) {
  return a.compare(b) <= 0 ? { start: a, end: b } : { start: b, end: a };
}

/** Lazily checks the span around an anchor, visiting each intervening day at most once. */
export function createContiguousRangeValidator(
  anchor: CalendarDate,
  isUnavailable: (date: CalendarDate) => boolean
) {
  const sides = {
    before: { date: anchor, blocked: false },
    after: { date: anchor, blocked: false },
  };
  return (date: CalendarDate) => {
    const direction = date.compare(anchor) < 0 ? -1 : 1;
    const side = direction === -1 ? sides.before : sides.after;
    while (!side.blocked && date.compare(side.date) * direction > 0) {
      const next = side.date.add({ days: direction });
      if (isUnavailable(next)) side.blocked = true;
      else side.date = next;
    }
    return date.compare(side.date) * direction <= 0;
  };
}

export interface RangePosition {
  isSelected: boolean;
  isStart: boolean;
  isEnd: boolean;
  /** The highlight band rounds off at the edge of a week row or month. */
  isBandStart: boolean;
  isBandEnd: boolean;
}

export function rangePosition(
  date: CalendarDate,
  weekday: number,
  range: { start: CalendarDate; end: CalendarDate } | null
): RangePosition {
  const isSelected =
    range !== null && date.compare(range.start) >= 0 && date.compare(range.end) <= 0;
  return {
    isSelected,
    isStart: isSelected && isSameDay(date, range.start),
    isEnd: isSelected && isSameDay(date, range.end),
    isBandStart: isSelected && (weekday === 0 || isSameDay(date, startOfMonth(date))),
    isBandEnd: isSelected && (weekday === 6 || isSameDay(date, endOfMonth(date))),
  };
}

export function yearsBetween(minValue: DateValue, maxValue: DateValue) {
  return Array.from(
    { length: Math.max(0, maxValue.year - minValue.year + 1) },
    (_year, index) => minValue.year + index
  );
}

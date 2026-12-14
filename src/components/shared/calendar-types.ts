import type { CalendarDate } from '@internationalized/date';
import type { ReactElement, ReactNode } from 'react';

import type { DateValue, FirstDayOfWeek } from './calendar-state.js';

export type { DateRange, DateValue, FirstDayOfWeek } from './calendar-state.js';

/** Props with the same meaning on Calendar and RangeCalendar. */
export interface CalendarBaseProps {
  /** Defaults to a header with a year picker and one month grid. */
  children?: ReactNode;
  className?: string;
  /** Defaults to January 1, 1900. */
  minValue?: DateValue;
  /** Defaults to December 31, 2099. */
  maxValue?: DateValue;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  /** A day in the visible month. */
  focusedValue?: CalendarDate;
  defaultFocusedValue?: DateValue;
  onFocusedChange?: (date: CalendarDate) => void;
  /** Number of months shown together. Render one Grid for each with its offset. */
  visibleMonths?: number;
  firstDayOfWeek?: FirstDayOfWeek;
  isYearPickerOpen?: boolean;
  defaultYearPickerOpen?: boolean;
  onYearPickerOpenChange?: (isOpen: boolean) => void;
  accessibilityLabel?: string;
}

export interface CalendarGridBaseProps {
  /** Renders each day. Return a Cell for the given date. */
  children?: (date: CalendarDate) => ReactElement;
  className?: string;
  /** Months after the first visible month. */
  monthOffset?: number;
  weekdayStyle?: 'narrow' | 'short' | 'long';
}

export interface CalendarCellBaseProps {
  date: CalendarDate;
  /** Defaults to the localized day number. */
  children?: ReactNode;
  className?: string;
}

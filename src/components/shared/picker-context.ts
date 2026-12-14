import type { CalendarDate } from '@internationalized/date';
import { createContext } from 'react';

import type { DateRange, DateValue } from './calendar-state.js';

interface PickerState<T> {
  value: T | null;
  onValueChange: (value: T) => void;
  minValue?: DateValue;
  maxValue?: DateValue;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  isDateUnavailable?: (date: CalendarDate, anchor: CalendarDate | null) => boolean;
  allowsNonContiguousRanges?: boolean;
}

/** Connects a native calendar to the picker that shows it. */
export const DatePickerStateContext = createContext<PickerState<DateValue> | null>(null);
export const RangePickerStateContext = createContext<PickerState<DateRange> | null>(null);

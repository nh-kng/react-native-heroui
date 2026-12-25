import type { CalendarDate } from '@internationalized/date';
import type { ComponentProps, ReactNode } from 'react';

import type { DateField } from '../../primitives/web/components/date-field/index.js';
import type * as W from '../../primitives/web/components/date-range-picker/index.js';
import type { DateRange, DateValue, FirstDayOfWeek } from '../shared/calendar-state.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';

type OwnedProps =
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'isOpen'
  | 'defaultOpen'
  | 'onOpenChange'
  | 'minValue'
  | 'maxValue'
  | 'isDateUnavailable'
  | 'allowsNonContiguousRanges'
  | 'granularity'
  | 'hourCycle'
  | 'shouldForceLeadingZeros'
  | 'shouldCloseOnSelect'
  | 'firstDayOfWeek'
  | 'isDisabled'
  | 'isInvalid'
  | 'isRequired'
  | 'isReadOnly'
  | 'aria-label';

export interface DateRangePickerProps {
  children?: ReactNode;
  className?: string;
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (value: DateRange | null) => void;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  minValue?: DateValue;
  maxValue?: DateValue;
  isDateUnavailable?: (date: CalendarDate, anchor: CalendarDate | null) => boolean;
  /** Lets a range span days that are unavailable. */
  allowsNonContiguousRanges?: boolean;
  /** Smallest unit shown. Defaults to day for dates and minute for dates with a time. */
  granularity?: 'day' | 'hour' | 'minute' | 'second';
  hourCycle?: 12 | 24;
  shouldForceLeadingZeros?: boolean;
  /** Defaults to true. */
  shouldCloseOnSelect?: boolean;
  firstDayOfWeek?: FirstDayOfWeek;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.DateRangePicker<DateValue>>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface DateRangePickerGroupProps {
  /** Two Inputs with a RangeSeparator between them, then Trigger. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof DateField.Group>, 'variant' | 'fullWidth'>;
  nativeProps?: ViewOptions;
}

export interface DateRangePickerInputProps {
  /** Which end of the range this input edits. */
  part: 'start' | 'end';
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof DateField.Input>, 'slot'>;
  nativeProps?: ViewOptions;
}

export interface DateRangePickerRangeSeparatorProps {
  /** Defaults to a dash. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: TextOptions;
}

export interface DateRangePickerTriggerProps {
  /** Replaces the default calendar icon. */
  children?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.DateRangePicker.Trigger>,
    'slot' | 'onPress' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface DateRangePickerContentProps {
  /** Defaults to a RangeCalendar with a year picker. */
  children?: ReactNode;
  className?: string;
  placement?: 'top' | 'bottom';
  webProps?: PlatformOptions<
    ComponentProps<typeof W.DateRangePicker.Popover>,
    'isOpen' | 'defaultOpen' | 'onOpenChange' | 'placement'
  >;
  nativeProps?: ViewOptions<'style'>;
}

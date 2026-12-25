import type { CalendarDate } from '@internationalized/date';
import type { ComponentProps, ReactNode } from 'react';

import type { DateField } from '../../primitives/web/components/date-field/index.js';
import type * as W from '../../primitives/web/components/date-picker/index.js';
import type { DateValue, FirstDayOfWeek } from '../shared/calendar-state.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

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

export interface DatePickerProps {
  children?: ReactNode;
  className?: string;
  value?: DateValue | null;
  defaultValue?: DateValue | null;
  onValueChange?: (value: DateValue | null) => void;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  minValue?: DateValue;
  maxValue?: DateValue;
  isDateUnavailable?: (date: CalendarDate) => boolean;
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
  webProps?: PlatformOptions<ComponentProps<typeof W.DatePicker<DateValue>>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface DatePickerGroupProps {
  /** Input, then Trigger. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof DateField.Group>, 'variant' | 'fullWidth'>;
  nativeProps?: ViewOptions;
}

export interface DatePickerInputProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof DateField.Input>, 'slot'>;
  nativeProps?: ViewOptions;
}

export interface DatePickerTriggerProps {
  /** Replaces the default calendar icon. */
  children?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.DatePicker.Trigger>,
    'slot' | 'onPress' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface DatePickerContentProps {
  /** Defaults to a Calendar with a year picker. */
  children?: ReactNode;
  className?: string;
  placement?: 'top' | 'bottom';
  webProps?: PlatformOptions<
    ComponentProps<typeof W.DatePicker.Popover>,
    'isOpen' | 'defaultOpen' | 'onOpenChange' | 'placement'
  >;
  nativeProps?: ViewOptions<'style'>;
}

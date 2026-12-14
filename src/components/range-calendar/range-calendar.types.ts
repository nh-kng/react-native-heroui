import type { CalendarDate } from '@internationalized/date';
import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/range-calendar/index.js';
import type {
  CalendarBaseProps,
  CalendarCellBaseProps,
  CalendarGridBaseProps,
  DateRange,
} from '../shared/calendar-types.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';

export type { DateRange } from '../shared/calendar-types.js';

type OwnedProps =
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'minValue'
  | 'maxValue'
  | 'isDateUnavailable'
  | 'isDisabled'
  | 'isReadOnly'
  | 'isInvalid'
  | 'focusedValue'
  | 'defaultFocusedValue'
  | 'onFocusChange'
  | 'visibleDuration'
  | 'firstDayOfWeek'
  | 'selectionMode'
  | 'isYearPickerOpen'
  | 'defaultYearPickerOpen'
  | 'onYearPickerOpenChange'
  | 'allowsNonContiguousRanges'
  | 'aria-label';

export interface RangeCalendarProps extends CalendarBaseProps {
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (value: DateRange) => void;
  isDateUnavailable?: (date: CalendarDate, anchor: CalendarDate | null) => boolean;
  /** Lets a range span days that are unavailable. */
  allowsNonContiguousRanges?: boolean;
  webProps?: PlatformOptions<ComponentProps<typeof W.RangeCalendar>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface RangeCalendarHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface RangeCalendarHeadingProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.RangeCalendar.Heading>>;
  nativeProps?: TextOptions;
}

export interface RangeCalendarPreviousButtonProps {
  /** Replaces the default chevron. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.RangeCalendar.NavButton>, 'slot' | 'onPress'>;
  nativeProps?: PressableOptions<'accessibilityRole' | 'role'>;
}

export type RangeCalendarNextButtonProps = RangeCalendarPreviousButtonProps;

export interface RangeCalendarGridProps extends CalendarGridBaseProps {
  webProps?: PlatformOptions<
    ComponentProps<typeof W.RangeCalendar.Grid>,
    'offset' | 'weekdayStyle'
  >;
  nativeProps?: ViewOptions;
}

export interface RangeCalendarCellProps extends CalendarCellBaseProps {
  webProps?: PlatformOptions<ComponentProps<typeof W.RangeCalendar.Cell>, 'date'>;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface RangeCalendarCellIndicatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: ViewOptions;
}

export interface RangeCalendarYearPickerTriggerProps {
  className?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.RangeCalendar.YearPickerTrigger>,
    'onPress' | 'onClick'
  >;
  nativeProps?: PressableOptions<'accessibilityRole' | 'role'>;
}

export interface RangeCalendarYearPickerGridProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

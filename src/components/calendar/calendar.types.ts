import type { CalendarDate } from '@internationalized/date';
import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/calendar/index.js';
import type {
  CalendarBaseProps,
  CalendarCellBaseProps,
  CalendarGridBaseProps,
  DateValue,
} from '../shared/calendar-types.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';

export type { DateRange, DateValue, FirstDayOfWeek } from '../shared/calendar-types.js';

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
  | 'aria-label';

export interface CalendarProps extends CalendarBaseProps {
  value?: DateValue | null;
  defaultValue?: DateValue | null;
  onValueChange?: (value: DateValue | null) => void;
  isDateUnavailable?: (date: CalendarDate) => boolean;
  webProps?: PlatformOptions<ComponentProps<typeof W.Calendar<DateValue, 'single'>>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface CalendarHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface CalendarHeadingProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Calendar.Heading>>;
  nativeProps?: TextOptions;
}

export interface CalendarPreviousButtonProps {
  /** Replaces the default chevron. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Calendar.NavButton>, 'slot' | 'onPress'>;
  nativeProps?: PressableOptions<'accessibilityRole' | 'role'>;
}

export type CalendarNextButtonProps = CalendarPreviousButtonProps;

export interface CalendarGridProps extends CalendarGridBaseProps {
  webProps?: PlatformOptions<ComponentProps<typeof W.Calendar.Grid>, 'offset' | 'weekdayStyle'>;
  nativeProps?: ViewOptions;
}

export interface CalendarCellProps extends CalendarCellBaseProps {
  webProps?: PlatformOptions<ComponentProps<typeof W.Calendar.Cell>, 'date'>;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface CalendarCellIndicatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: ViewOptions;
}

export interface CalendarYearPickerTriggerProps {
  className?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Calendar.YearPickerTrigger>,
    'onPress' | 'onClick'
  >;
  nativeProps?: PressableOptions<'accessibilityRole' | 'role'>;
}

export interface CalendarYearPickerGridProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/date-field/index.js';
import type { DateValue } from '../shared/calendar-state.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

type OwnedProps =
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'minValue'
  | 'maxValue'
  | 'granularity'
  | 'hourCycle'
  | 'shouldForceLeadingZeros'
  | 'isDisabled'
  | 'isInvalid'
  | 'isRequired'
  | 'isReadOnly'
  | 'fullWidth'
  | 'aria-label';

export interface DateFieldProps {
  children?: ReactNode;
  className?: string;
  value?: DateValue | null;
  defaultValue?: DateValue | null;
  /** Runs once every segment is filled, and with null when every segment is cleared. */
  onValueChange?: (value: DateValue | null) => void;
  minValue?: DateValue;
  maxValue?: DateValue;
  /** Smallest unit shown. Defaults to day for dates and minute for dates with a time. */
  granularity?: 'day' | 'hour' | 'minute' | 'second';
  /** Defaults to the clock of the current locale. */
  hourCycle?: 12 | 24;
  shouldForceLeadingZeros?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.DateField<DateValue>>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface DateFieldGroupProps {
  /** Input with an optional Prefix and Suffix. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.DateField.Group>, 'variant' | 'fullWidth'>;
  nativeProps?: ViewOptions;
}

export interface DateFieldInputProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.DateField.Input>, 'slot'>;
  nativeProps?: ViewOptions;
}

export interface DateFieldPrefixProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export type DateFieldSuffixProps = DateFieldPrefixProps;

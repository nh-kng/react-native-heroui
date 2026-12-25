import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/time-field/index.js';
import type { TimeValue } from '../shared/date-segments.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export type { TimeValue } from '../shared/date-segments.js';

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

export interface TimeFieldProps {
  children?: ReactNode;
  className?: string;
  value?: TimeValue | null;
  defaultValue?: TimeValue | null;
  /** Runs once every segment is filled, and with null when every segment is cleared. */
  onValueChange?: (value: TimeValue | null) => void;
  minValue?: TimeValue;
  maxValue?: TimeValue;
  /** Smallest unit shown. Defaults to minute. */
  granularity?: 'hour' | 'minute' | 'second';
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
  webProps?: PlatformOptions<ComponentProps<typeof W.TimeField<TimeValue>>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface TimeFieldGroupProps {
  /** Input with an optional Prefix and Suffix. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.TimeField.Group>, 'variant' | 'fullWidth'>;
  nativeProps?: ViewOptions;
}

export interface TimeFieldInputProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.TimeField.Input>, 'slot'>;
  nativeProps?: ViewOptions;
}

export interface TimeFieldPrefixProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export type TimeFieldSuffixProps = TimeFieldPrefixProps;

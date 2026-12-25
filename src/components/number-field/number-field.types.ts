import type { ComponentProps, ReactNode } from 'react';
import type { TextInputProps } from 'react-native';

import type * as W from '../../primitives/web/components/number-field/index.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

type OwnedProps =
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'minValue'
  | 'maxValue'
  | 'step'
  | 'formatOptions'
  | 'isDisabled'
  | 'isInvalid'
  | 'isRequired'
  | 'isReadOnly'
  | 'variant'
  | 'fullWidth'
  | 'aria-label';

export interface NumberFieldProps {
  children?: ReactNode;
  className?: string;
  /** NaN represents an empty field. */
  value?: number;
  defaultValue?: number;
  /** Runs when a typed value is committed or a step button is pressed. Receives NaN when cleared. */
  onValueChange?: (value: number) => void;
  minValue?: number;
  maxValue?: number;
  step?: number;
  formatOptions?: Intl.NumberFormatOptions;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.NumberField>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface NumberFieldGroupProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.NumberField.Group>>;
  nativeProps?: ViewOptions;
}

export interface NumberFieldInputProps {
  className?: string;
  placeholder?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.NumberField.Input>,
    'value' | 'defaultValue' | 'onChange' | 'placeholder'
  >;
  nativeProps?: PlatformOptions<
    TextInputProps,
    'value' | 'defaultValue' | 'onChangeText' | 'placeholder' | 'editable' | 'readOnly'
  >;
}

export interface NumberFieldIncrementButtonProps {
  /** Replaces the default icon. */
  children?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.NumberField.IncrementButton>,
    'slot' | 'onPress' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export type NumberFieldDecrementButtonProps = NumberFieldIncrementButtonProps;

import type { ComponentProps, ReactNode } from 'react';
import type { TextInputProps } from 'react-native';

import type * as W from '../../primitives/web/components/color-field/index.js';
import type { ColorChannel, ColorInput, ColorSpace, HsbaColor } from '../shared/color.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

export interface ColorFieldProps {
  children?: ReactNode;
  className?: string;
  value?: ColorInput | null;
  defaultValue?: ColorInput | null;
  /** Runs when typed text is committed. Receives null when the field is cleared. */
  onValueChange?: (color: HsbaColor | null) => void;
  /** Edits one channel as a number instead of the hex color. */
  channel?: ColorChannel;
  /** Space used for saturation. Defaults to hsb. */
  colorSpace?: ColorSpace;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorField>,
    | 'value'
    | 'defaultValue'
    | 'onChange'
    | 'channel'
    | 'colorSpace'
    | 'isDisabled'
    | 'isInvalid'
    | 'isRequired'
    | 'isReadOnly'
    | 'fullWidth'
    | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface ColorFieldGroupProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorField.Group>, 'variant' | 'fullWidth'>;
  nativeProps?: ViewOptions;
}

export interface ColorFieldInputProps {
  className?: string;
  placeholder?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorField.Input>,
    'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'disabled' | 'readOnly'
  >;
  nativeProps?: PlatformOptions<
    TextInputProps,
    | 'value'
    | 'defaultValue'
    | 'onChangeText'
    | 'placeholder'
    | 'editable'
    | 'readOnly'
    | 'accessibilityLabel'
  >;
}

export interface ColorFieldPrefixProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export type ColorFieldSuffixProps = ColorFieldPrefixProps;

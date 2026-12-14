import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/color-swatch-picker/index.js';
import type { ColorInput, HsbaColor } from '../shared/color.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

export interface ColorSwatchPickerProps {
  children?: ReactNode;
  className?: string;
  value?: ColorInput;
  defaultValue?: ColorInput;
  onValueChange?: (color: HsbaColor) => void;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circle' | 'square';
  layout?: 'grid' | 'stack';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorSwatchPicker>,
    'value' | 'defaultValue' | 'onChange' | 'size' | 'variant' | 'layout' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface ColorSwatchPickerItemProps {
  color: ColorInput;
  /** Defaults to Swatch and Indicator. */
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorSwatchPicker.Item>,
    'color' | 'isDisabled' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface ColorSwatchPickerSwatchProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorSwatchPicker.Swatch>, 'color'>;
  nativeProps?: ViewOptions;
}

export interface ColorSwatchPickerIndicatorProps {
  /** Replaces the default checkmark. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: ViewOptions;
}

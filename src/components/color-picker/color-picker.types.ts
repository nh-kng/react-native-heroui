import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/color-picker/index.js';
import type { ColorInput, HsbaColor } from '../shared/color.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

export interface ColorPickerProps {
  /** Trigger and Content. Color controls inside either one share this value. */
  children?: ReactNode;
  className?: string;
  value?: ColorInput;
  defaultValue?: ColorInput;
  onValueChange?: (color: HsbaColor) => void;
  nativeProps?: ViewOptions;
}

export interface ColorPickerTriggerProps {
  /** Usually a ColorSwatch and a Label. */
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorPicker.Trigger>,
    'isDisabled' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface ColorPickerContentProps {
  children?: ReactNode;
  className?: string;
  placement?: 'top' | 'bottom';
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorPicker.Popover>,
    'isOpen' | 'defaultOpen' | 'onOpenChange' | 'placement'
  >;
  nativeProps?: ViewOptions<'style'>;
}

import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/color-slider/index.js';
import type { ColorChannel, ColorInput, ColorSpace, HsbaColor } from '../shared/color.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

export interface ColorSliderProps {
  /** An optional Label and Output, then Track. */
  children?: ReactNode;
  className?: string;
  channel: ColorChannel;
  /** Space used for saturation. Defaults to hsb; other channels imply their own space. */
  colorSpace?: ColorSpace;
  value?: ColorInput;
  defaultValue?: ColorInput;
  onValueChange?: (color: HsbaColor) => void;
  /** Runs when a drag ends. */
  onChangeEnd?: (color: HsbaColor) => void;
  orientation?: 'horizontal' | 'vertical';
  isDisabled?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorSlider>,
    | 'channel'
    | 'colorSpace'
    | 'value'
    | 'defaultValue'
    | 'onChange'
    | 'onChangeEnd'
    | 'orientation'
    | 'isDisabled'
    | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface ColorSliderOutputProps {
  /** Replaces the formatted channel value. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorSlider.Output>>;
  nativeProps?: TextOptions;
}

export interface ColorSliderTrackProps {
  /** Defaults to one Thumb. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorSlider.Track>>;
  nativeProps?: ViewOptions<'onLayout'>;
}

export interface ColorSliderThumbProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorSlider.Thumb>>;
  nativeProps?: ViewOptions<'accessibilityLabel'>;
}

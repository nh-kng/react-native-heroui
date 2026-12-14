import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/color-area/index.js';
import type { ColorChannel, ColorInput, ColorSpace, HsbaColor } from '../shared/color.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

type AreaChannel = Exclude<ColorChannel, 'alpha'>;

export interface ColorAreaProps {
  /** Defaults to one Thumb. */
  children?: ReactNode;
  className?: string;
  value?: ColorInput;
  defaultValue?: ColorInput;
  onValueChange?: (color: HsbaColor) => void;
  /** Runs when a drag ends. */
  onChangeEnd?: (color: HsbaColor) => void;
  /** Defaults to hsb. */
  colorSpace?: ColorSpace;
  /** Defaults to saturation. Both channels must belong to colorSpace. */
  xChannel?: AreaChannel;
  /** Defaults to brightness. */
  yChannel?: AreaChannel;
  isDisabled?: boolean;
  showDots?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorArea>,
    | 'value'
    | 'defaultValue'
    | 'onChange'
    | 'onChangeEnd'
    | 'colorSpace'
    | 'xChannel'
    | 'yChannel'
    | 'isDisabled'
    | 'showDots'
    | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'onLayout'>;
}

export interface ColorAreaThumbProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ColorArea.Thumb>>;
  nativeProps?: ViewOptions<'accessibilityLabel'>;
}

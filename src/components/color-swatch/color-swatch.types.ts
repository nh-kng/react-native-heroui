import type { ComponentProps } from 'react';

import type * as W from '../../primitives/web/components/color-swatch/index.js';
import type { ColorInput } from '../shared/color.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ColorChannel,
  ColorFormat,
  ColorInput,
  ColorSpace,
  HsbaColor,
} from '../shared/color.js';

export interface ColorSwatchProps {
  className?: string;
  /** Defaults to the color of a surrounding ColorPicker. */
  color?: ColorInput;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ColorSwatch>,
    'color' | 'size' | 'shape' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

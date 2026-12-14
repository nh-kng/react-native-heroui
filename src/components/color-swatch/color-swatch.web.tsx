import { forwardRef, type ComponentRef } from 'react';

import type { ColorSwatchProps } from './color-swatch.types.js';
import * as W from '../../primitives/web/components/color-swatch/index.js';
import { toAriaColor } from '../shared/color-web.js';

export type * from './color-swatch.types.js';

export type ColorSwatchRootRef = ComponentRef<typeof W.ColorSwatch>;
const ColorSwatchRoot = forwardRef<ColorSwatchRootRef, ColorSwatchProps>(function ColorSwatch(
  { className, color, size, shape, accessibilityLabel, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.ColorSwatch
      {...webProps}
      ref={ref}
      className={className}
      color={color === undefined ? undefined : toAriaColor(color)}
      size={size}
      shape={shape}
      aria-label={accessibilityLabel}
    />
  );
});

export const ColorSwatch = Object.assign(ColorSwatchRoot, { Root: ColorSwatchRoot });

import { forwardRef, useContext } from 'react';
import { View } from 'react-native';

import type { ColorSwatchProps } from './color-swatch.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { ColorContext } from '../shared/color-context.js';
import { ColorFill } from '../shared/color-paint.native.js';
import { formatColor, parseColor } from '../shared/color.js';

export type * from './color-swatch.types.js';
export type ColorSwatchRootRef = RNViewRef;

const SIZE = { xs: 'size-4', sm: 'size-6', md: 'size-8', lg: 'size-9', xl: 'size-10' } as const;
const CIRCLE = {
  xs: 'rounded-lg',
  sm: 'rounded-xl',
  md: 'rounded-2xl',
  lg: 'rounded-3xl',
  xl: 'rounded-3xl',
} as const;

const ColorSwatchRoot = forwardRef<ColorSwatchRootRef, ColorSwatchProps>(function ColorSwatch(
  { className, color, size = 'md', shape = 'circle', accessibilityLabel, nativeProps },
  ref
) {
  const picker = useContext(ColorContext);
  // React Aria also shows a missing color as fully transparent.
  const shown =
    color === undefined ? (picker?.value ?? parseColor('#ffffff00')) : parseColor(color);
  const radius = shape === 'circle' ? CIRCLE[size] : 'rounded-md';
  return (
    <View
      {...nativeProps}
      ref={ref}
      accessible
      accessibilityRole="image"
      accessibilityLabel={
        accessibilityLabel ?? (shown.alpha === 0 ? 'transparent' : formatColor(shown, 'hex'))
      }
      className={cn('relative shrink-0 overflow-hidden', SIZE[size], radius, className)}>
      <ColorFill color={shown} />
      <View
        pointerEvents="none"
        className={cn('absolute inset-0 border border-black/10', radius)}
      />
    </View>
  );
});

export const ColorSwatch = Object.assign(ColorSwatchRoot, { Root: ColorSwatchRoot });

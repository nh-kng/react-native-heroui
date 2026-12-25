import { createContext, forwardRef, useContext, useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

import type {
  ColorSwatchPickerIndicatorProps,
  ColorSwatchPickerItemProps,
  ColorSwatchPickerProps,
  ColorSwatchPickerSwatchProps,
} from './color-swatch-picker.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { useColorValue } from '../shared/color-context.js';
import { ColorFill } from '../shared/color-paint.native.js';
import {
  formatColor,
  isLightColor,
  isSameColor,
  parseColor,
  type HsbaColor,
} from '../shared/color.js';
import { EASE_OUT, useNativeMotion } from '../shared/use-native-motion.js';

export type * from './color-swatch-picker.types.js';
export type ColorSwatchPickerRootRef = RNViewRef;
export type ColorSwatchPickerItemRef = RNViewRef;
export type ColorSwatchPickerSwatchRef = RNViewRef;

type Size = NonNullable<ColorSwatchPickerProps['size']>;
const ITEM: Record<Size, string> = {
  xs: 'size-4 border',
  sm: 'size-6 border-2',
  md: 'size-8 border-2',
  lg: 'size-9 border-3',
  xl: 'size-10 border-3',
};
const CIRCLE: Record<Size, string> = {
  xs: 'rounded-lg',
  sm: 'rounded-xl',
  md: 'rounded-2xl',
  lg: 'rounded-3xl',
  xl: 'rounded-3xl',
};
const SQUARE: Record<Size, { item: string; swatch: string }> = {
  xs: { item: 'rounded-md', swatch: 'rounded-md' },
  sm: { item: 'rounded-lg', swatch: 'rounded-lg' },
  md: { item: 'rounded-xl', swatch: 'rounded-lg' },
  lg: { item: 'rounded-xl', swatch: 'rounded-lg' },
  xl: { item: 'rounded-xl', swatch: 'rounded-lg' },
};

interface PickerState {
  selected: HsbaColor;
  size: Size;
  variant: 'circle' | 'square';
  select: (color: HsbaColor) => void;
}
const PickerContext = createContext<PickerState | null>(null);
interface ItemState {
  color: HsbaColor;
  isSelected: boolean;
}
const ItemContext = createContext<ItemState | null>(null);

function usePicker() {
  const picker = useContext(PickerContext);
  if (!picker) throw new Error('ColorSwatchPicker parts must be used within a ColorSwatchPicker');
  return picker;
}
function useItem() {
  const item = useContext(ItemContext);
  if (!item) throw new Error('A color swatch must be used within a ColorSwatchPicker.Item');
  return item;
}

const ColorSwatchPickerRoot = forwardRef<ColorSwatchPickerRootRef, ColorSwatchPickerProps>(
  function ColorSwatchPicker(
    {
      children,
      className,
      value,
      defaultValue,
      onValueChange,
      size = 'md',
      variant = 'circle',
      layout = 'grid',
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const [selected, select] = useColorValue(value, defaultValue, onValueChange);
    return (
      <PickerContext value={{ selected, size, variant, select }}>
        <View
          {...nativeProps}
          ref={ref}
          role="radiogroup"
          accessibilityLabel={accessibilityLabel}
          className={cn(
            'flex-wrap items-center gap-2',
            layout === 'stack' ? 'flex-col' : 'flex-row',
            className
          )}>
          {children}
        </View>
      </PickerContext>
    );
  }
);

const ColorSwatchPickerItem = forwardRef<ColorSwatchPickerItemRef, ColorSwatchPickerItemProps>(
  function ColorSwatchPickerItem(
    { color: input, children, className, isDisabled = false, accessibilityLabel, nativeProps },
    ref
  ) {
    const { selected, size, variant, select } = usePicker();
    const color = parseColor(input);
    const isSelected = isSameColor(color, selected);
    const label = formatColor(color, 'hex');
    return (
      <ItemContext value={{ color, isSelected }}>
        <Pressable
          hitSlop={4}
          {...nativeProps}
          ref={ref}
          accessibilityRole="radio"
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ checked: isSelected, disabled: isDisabled }}
          disabled={isDisabled}
          onPress={() => {
            if (!isSelected) select(color);
          }}
          className={cn(
            'relative items-center justify-center border-transparent',
            ITEM[size],
            variant === 'circle' ? CIRCLE[size] : SQUARE[size].item,
            isSelected && 'shadow-field',
            isDisabled && 'opacity-disabled',
            className
          )}
          style={isSelected ? { borderColor: label } : undefined}>
          {children ?? (
            <>
              <ColorSwatchPickerSwatch />
              <ColorSwatchPickerIndicator />
            </>
          )}
        </Pressable>
      </ItemContext>
    );
  }
);

/** Follows the CSS transitions: the swatch shrinks into its ring and the mark grows in. */
function useSelectedScale(isSelected: boolean, off: number, on: number) {
  const hasMotion = useNativeMotion();
  const scale = useSharedValue(isSelected ? on : off);
  useEffect(() => {
    const target = isSelected ? on : off;
    scale.set(hasMotion ? withTiming(target, { duration: 250, easing: EASE_OUT }) : target);
  }, [hasMotion, isSelected, off, on, scale]);
  return useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
}

const ColorSwatchPickerSwatch = forwardRef<
  ColorSwatchPickerSwatchRef,
  ColorSwatchPickerSwatchProps
>(function ColorSwatchPickerSwatch({ className, nativeProps }, ref) {
  const { size, variant } = usePicker();
  const { color, isSelected } = useItem();
  const style = useSelectedScale(isSelected, 1, 0.77);
  return (
    <Animated.View style={[{ width: '100%', height: '100%' }, style]}>
      <View
        {...nativeProps}
        ref={ref}
        className={cn(
          'size-full overflow-hidden',
          variant === 'circle' ? CIRCLE[size] : SQUARE[size].swatch,
          className
        )}>
        <ColorFill color={color} />
      </View>
    </Animated.View>
  );
});

function ColorSwatchPickerIndicator({
  children,
  className,
  nativeProps,
}: ColorSwatchPickerIndicatorProps) {
  const { color, isSelected } = useItem();
  const style = useSelectedScale(isSelected, 0, 1);
  return (
    <View
      {...nativeProps}
      pointerEvents="none"
      className={cn('absolute inset-0 items-center justify-center', className)}>
      <Animated.View
        style={[
          { width: '33%', height: '33%', alignItems: 'center', justifyContent: 'center' },
          style,
        ]}>
        {children ?? (
          <Svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <Path
              d="M2.5 6L5 8.5L9.5 3"
              stroke={isLightColor(color) ? '#000' : '#fff'}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        )}
      </Animated.View>
    </View>
  );
}

export const ColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Root: ColorSwatchPickerRoot,
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
});

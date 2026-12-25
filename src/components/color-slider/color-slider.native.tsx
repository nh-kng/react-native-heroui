import { createContext, forwardRef, useContext, useRef } from 'react';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import type {
  ColorSliderOutputProps,
  ColorSliderProps,
  ColorSliderThumbProps,
  ColorSliderTrackProps,
} from './color-slider.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { useColorValue } from '../shared/color-context.js';
import { ChannelTrack } from '../shared/color-paint.native.js';
import {
  channelLabel,
  channelRange,
  channelSpace,
  channelValue,
  formatColor,
  snapChannel,
  trackColor,
  withChannel,
  type ColorChannel,
  type ColorSpace,
  type HsbaColor,
} from '../shared/color.js';
import { useTrackGesture } from '../shared/use-track-gesture.js';

export type * from './color-slider.types.js';
export type ColorSliderRootRef = RNViewRef;
export type ColorSliderOutputRef = RNTextRef;
export type ColorSliderTrackRef = RNViewRef;
export type ColorSliderThumbRef = RNViewRef;

/** Half of the 20px track, so the thumb stays inside its rounded ends. */
const INSET = 10;

interface SliderState {
  color: HsbaColor;
  channel: ColorChannel;
  space: ColorSpace;
  isVertical: boolean;
  isDisabled: boolean;
  accessibilityLabel?: string;
  moveTo: (share: number) => void;
  finish: () => void;
  step: (steps: number) => void;
}
const SliderContext = createContext<SliderState | null>(null);

function useSlider() {
  const slider = useContext(SliderContext);
  if (!slider) throw new Error('ColorSlider parts must be used within a ColorSlider');
  return slider;
}

const ColorSliderRoot = forwardRef<ColorSliderRootRef, ColorSliderProps>(function ColorSlider(
  {
    children = <ColorSliderTrack />,
    className,
    channel,
    colorSpace,
    value,
    defaultValue,
    onValueChange,
    onChangeEnd,
    orientation = 'horizontal',
    isDisabled = false,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const [color, setColor] = useColorValue(value, defaultValue, onValueChange);
  const latest = useRef(color);
  const space = channelSpace(channel, colorSpace);
  const isVertical = orientation === 'vertical';
  const { min, max, step: size } = channelRange(channel);
  const change = (next: number) => {
    const result = withChannel(color, channel, snapChannel(channel, next), space);
    latest.current = result;
    if (channelValue(result, channel, space) !== channelValue(color, channel, space)) {
      setColor(result);
    }
  };
  const finish = () => onChangeEnd?.(latest.current);
  return (
    <SliderContext
      value={{
        color,
        channel,
        space,
        isVertical,
        isDisabled,
        accessibilityLabel,
        finish,
        moveTo: (share) => change(min + share * (max - min)),
        step: (steps) => {
          change(channelValue(color, channel, space) + steps * size);
          finish();
        },
      }}>
      <View
        {...nativeProps}
        ref={ref}
        className={cn(
          isVertical
            ? 'h-full items-center gap-2'
            : 'w-full flex-row flex-wrap items-center justify-between gap-1',
          isDisabled && 'opacity-disabled',
          className
        )}>
        {children}
      </View>
    </SliderContext>
  );
});

const ColorSliderOutput = forwardRef<ColorSliderOutputRef, ColorSliderOutputProps>(
  function ColorSliderOutput({ children, className, nativeProps }, ref) {
    const { color, channel, space } = useSlider();
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn('ms-auto text-sm font-medium tabular-nums text-foreground', className)}>
        {children ?? channelLabel(color, channel, space)}
      </HeroText>
    );
  }
);

const ColorSliderTrack = forwardRef<ColorSliderTrackRef, ColorSliderTrackProps>(
  function ColorSliderTrack({ children = <ColorSliderThumb />, className, nativeProps }, ref) {
    const { color, channel, space, isDisabled, isVertical, finish, moveTo } = useSlider();
    const { gesture, onLayout, size } = useTrackGesture({
      isDisabled,
      inset: INSET,
      axis: isVertical ? 'y' : 'x',
      onMove: (x, y) => moveTo(isVertical ? y : x),
      onEnd: finish,
    });
    return (
      <GestureDetector gesture={gesture}>
        <View
          {...nativeProps}
          ref={ref}
          collapsable={false}
          hitSlop={12}
          onLayout={onLayout}
          className={cn('relative', isVertical ? 'w-5 flex-1' : 'h-5 w-full', className)}>
          <View
            pointerEvents="none"
            className="absolute inset-0 overflow-hidden rounded-full border border-black/10">
            <ChannelTrack
              color={color}
              channel={channel}
              space={space}
              isVertical={isVertical}
              length={isVertical ? size.height : size.width}
              inset={INSET}
            />
          </View>
          <View
            pointerEvents="box-none"
            className={cn(
              'absolute',
              isVertical ? 'inset-x-0 inset-y-2.5' : 'inset-x-2.5 inset-y-0'
            )}>
            {children}
          </View>
        </View>
      </GestureDetector>
    );
  }
);

const ColorSliderThumb = forwardRef<ColorSliderThumbRef, ColorSliderThumbProps>(
  function ColorSliderThumb({ className, nativeProps }, ref) {
    const slider = useSlider();
    const { color, channel, space, isDisabled, isVertical, step } = slider;
    const { min, max } = channelRange(channel);
    const value = channelValue(color, channel, space);
    const position = `${((value - min) / (max - min)) * 100}%` as const;
    const shown = trackColor(color, channel);
    return (
      <View
        pointerEvents="none"
        className={cn(
          'absolute items-center justify-center',
          isVertical ? 'inset-x-0 h-0' : 'inset-y-0 w-0'
        )}
        style={isVertical ? { bottom: position } : { start: position }}>
        <View
          {...nativeProps}
          ref={ref}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={slider.accessibilityLabel ?? channel}
          accessibilityValue={{ text: channelLabel(color, channel, space) }}
          accessibilityState={{ disabled: isDisabled }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={({ nativeEvent }) => {
            if (!isDisabled) step(nativeEvent.actionName === 'increment' ? 5 : -5);
          }}
          className={cn(
            'size-4 rounded-full border-3 border-white bg-default shadow-overlay',
            className
          )}
          style={[
            !isDisabled && { backgroundColor: formatColor(shown, 'hex') },
            nativeProps?.style,
          ]}
        />
      </View>
    );
  }
);

export const ColorSlider = Object.assign(ColorSliderRoot, {
  Root: ColorSliderRoot,
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
});

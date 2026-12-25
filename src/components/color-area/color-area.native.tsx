import { createContext, forwardRef, useContext, useRef } from 'react';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import type { ColorAreaProps, ColorAreaThumbProps } from './color-area.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { useColorValue } from '../shared/color-context.js';
import { ChannelArea, DotTexture } from '../shared/color-paint.native.js';
import {
  channelLabel,
  channelRange,
  channelValue,
  formatColor,
  snapChannel,
  withChannel,
  type ColorChannel,
  type ColorSpace,
  type HsbaColor,
} from '../shared/color.js';
import { useTrackGesture } from '../shared/use-track-gesture.js';

export type * from './color-area.types.js';
export type ColorAreaRootRef = RNViewRef;
export type ColorAreaThumbRef = RNViewRef;

interface AreaState {
  color: HsbaColor;
  space: ColorSpace;
  xChannel: ColorChannel;
  yChannel: ColorChannel;
  isDisabled: boolean;
  isDragging: boolean;
  accessibilityLabel?: string;
  step: (channel: ColorChannel, steps: number) => void;
}
const AreaContext = createContext<AreaState | null>(null);

const ColorAreaRoot = forwardRef<ColorAreaRootRef, ColorAreaProps>(function ColorArea(
  {
    children = <ColorAreaThumb />,
    className,
    value,
    defaultValue,
    onValueChange,
    onChangeEnd,
    colorSpace = 'hsb',
    xChannel = 'saturation',
    yChannel = 'brightness',
    isDisabled = false,
    showDots = false,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const [color, setColor] = useColorValue(value, defaultValue, onValueChange);
  // Dragging ends before React renders the final value, so it is also kept here.
  const latest = useRef(color);
  const change = (next: HsbaColor) => {
    latest.current = next;
    if (formatColor(next, 'hsba') !== formatColor(color, 'hsba')) setColor(next);
  };
  const place = (from: HsbaColor, channel: ColorChannel, share: number) => {
    const { min, max } = channelRange(channel);
    return withChannel(from, channel, snapChannel(channel, min + share * (max - min)), colorSpace);
  };
  const { gesture, isDragging, onLayout } = useTrackGesture({
    isDisabled,
    axis: 'both',
    onMove: (x, y) => change(place(place(color, xChannel, x), yChannel, y)),
    onEnd: () => onChangeEnd?.(latest.current),
  });
  const step = (channel: ColorChannel, steps: number) => {
    const current = channelValue(color, channel, colorSpace);
    const next = snapChannel(channel, current + steps * channelRange(channel).step);
    change(withChannel(color, channel, next, colorSpace));
    onChangeEnd?.(latest.current);
  };
  return (
    <AreaContext
      value={{
        color,
        space: colorSpace,
        xChannel,
        yChannel,
        isDisabled,
        isDragging,
        accessibilityLabel,
        step,
      }}>
      <GestureDetector gesture={gesture}>
        <View
          {...nativeProps}
          ref={ref}
          collapsable={false}
          onLayout={onLayout}
          className={cn(
            'relative aspect-square w-full max-w-56 shrink-0',
            isDisabled && 'opacity-disabled',
            className
          )}>
          <View
            pointerEvents="none"
            className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10">
            <ChannelArea color={color} xChannel={xChannel} yChannel={yChannel} space={colorSpace} />
            {showDots && <DotTexture />}
          </View>
          {children}
        </View>
      </GestureDetector>
    </AreaContext>
  );
});

const ACTIONS = [
  { name: 'increment' },
  { name: 'decrement' },
  { name: 'increaseVertical', label: 'Increase vertical value' },
  { name: 'decreaseVertical', label: 'Decrease vertical value' },
];

const ColorAreaThumb = forwardRef<ColorAreaThumbRef, ColorAreaThumbProps>(function ColorAreaThumb(
  { className, nativeProps },
  ref
) {
  const area = useContext(AreaContext);
  if (!area) throw new Error('ColorArea.Thumb must be used within a ColorArea');
  const { color, space, xChannel, yChannel, isDisabled, isDragging, accessibilityLabel, step } =
    area;
  const share = (channel: ColorChannel) => {
    const { min, max } = channelRange(channel);
    return (channelValue(color, channel, space) - min) / (max - min);
  };
  const describe = (channel: ColorChannel) => `${channel} ${channelLabel(color, channel, space)}`;
  return (
    <View
      pointerEvents="none"
      className="absolute size-0 items-center justify-center"
      style={{ start: `${share(xChannel) * 100}%`, bottom: `${share(yChannel) * 100}%` }}>
      <View
        {...nativeProps}
        ref={ref}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel ?? 'Color picker'}
        accessibilityValue={{ text: `${describe(xChannel)}, ${describe(yChannel)}` }}
        accessibilityState={{ disabled: isDisabled }}
        accessibilityActions={ACTIONS}
        onAccessibilityAction={({ nativeEvent: { actionName } }) => {
          if (isDisabled) return;
          if (actionName === 'increment') step(xChannel, 5);
          else if (actionName === 'decrement') step(xChannel, -5);
          else step(yChannel, actionName === 'increaseVertical' ? 5 : -5);
        }}
        className={cn(
          'rounded-full border-3 border-white shadow-overlay',
          isDragging ? 'size-5' : 'size-4',
          className
        )}
        style={[
          { backgroundColor: formatColor({ ...color, alpha: 1 }, 'hex') },
          nativeProps?.style,
        ]}
      />
    </View>
  );
});

export const ColorArea = Object.assign(ColorAreaRoot, {
  Root: ColorAreaRoot,
  Thumb: ColorAreaThumb,
});

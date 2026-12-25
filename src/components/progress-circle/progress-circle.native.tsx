import { createContext, forwardRef, useContext, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Circle, Svg } from 'react-native-svg';

import type {
  ProgressCircleFillCircleProps,
  ProgressCircleProps,
  ProgressCircleTrackCircleProps,
  ProgressCircleTrackProps,
} from './progress-circle.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { resolveProgress, type ProgressState } from '../shared/progress-state.js';
import { EASE_OUT, useNativeMotion } from '../shared/use-native-motion.js';

export type * from './progress-circle.types.js';
export type ProgressCircleRootRef = RNViewRef;
export type ProgressCircleTrackRef = RNViewRef;

const STROKE_WIDTH = 4;
const CENTER = 18;
const RADIUS = CENTER - STROKE_WIDTH / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SIZES = { sm: 'size-5', md: 'size-7', lg: 'size-9' } as const;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const Context = createContext<
  (Required<Pick<ProgressCircleProps, 'color' | 'size'>> & { state: ProgressState }) | null
>(null);

function useProgressCircle() {
  const context = useContext(Context);
  if (!context) throw new Error('ProgressCircle parts must be used within a ProgressCircle');
  return context;
}

const ProgressCircleRoot = forwardRef<ProgressCircleRootRef, ProgressCircleProps>(
  function ProgressCircle(
    {
      children,
      className,
      value,
      minValue,
      maxValue,
      isIndeterminate,
      valueLabel,
      formatOptions,
      color = 'accent',
      size = 'md',
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const state = useMemo(
      () =>
        resolveProgress({ value, minValue, maxValue, isIndeterminate, valueLabel, formatOptions }),
      [value, minValue, maxValue, isIndeterminate, valueLabel, formatOptions]
    );
    const context = useMemo(() => ({ state, color, size }), [state, color, size]);
    return (
      <Context value={context}>
        <View
          accessible
          {...nativeProps}
          ref={ref}
          accessibilityRole="progressbar"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ busy: state.isIndeterminate }}
          accessibilityValue={
            state.isIndeterminate
              ? undefined
              : {
                  min: state.minValue,
                  max: state.maxValue,
                  now: state.value,
                  text: state.valueText,
                }
          }
          className={cn('flex-row items-center justify-center self-start', className)}>
          {children}
        </View>
      </Context>
    );
  }
);

const ProgressCircleTrack = forwardRef<ProgressCircleTrackRef, ProgressCircleTrackProps>(
  function ProgressCircleTrack({ children, className, nativeProps }, ref) {
    const { size, state } = useProgressCircle();
    const spin = useNativeMotion() && state.isIndeterminate;
    const rotation = useSharedValue(0);
    useEffect(() => {
      rotation.set(0);
      if (!spin) return;
      rotation.set(withRepeat(withTiming(360, { duration: 1000, easing: Easing.linear }), -1));
      return () => cancelAnimation(rotation);
    }, [rotation, spin]);
    const animated = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.get()}deg` }] }));
    return (
      <Animated.View
        {...nativeProps}
        ref={ref}
        className={cn(SIZES[size], className)}
        style={[nativeProps?.style, animated]}>
        <Svg width="100%" height="100%" fill="none" viewBox={`0 0 ${CENTER * 2} ${CENTER * 2}`}>
          {children}
        </Svg>
      </Animated.View>
    );
  }
);

function ProgressCircleTrackCircle({ nativeProps }: ProgressCircleTrackCircleProps) {
  useProgressCircle();
  const stroke = useThemeColor('default');
  return (
    <Circle
      cx={CENTER}
      cy={CENTER}
      r={RADIUS}
      stroke={stroke}
      strokeWidth={STROKE_WIDTH}
      {...nativeProps}
    />
  );
}

function ProgressCircleFillCircle({ nativeProps }: ProgressCircleFillCircleProps) {
  const { color, state } = useProgressCircle();
  const stroke = useThemeColor(color === 'default' ? 'default-foreground' : color);
  const animate = useNativeMotion();
  const target = state.isIndeterminate
    ? CIRCUMFERENCE * 0.75
    : CIRCUMFERENCE * (1 - state.percentage / 100);
  const offset = useSharedValue(target);
  useEffect(() => {
    offset.set(animate ? withTiming(target, { duration: 300, easing: EASE_OUT }) : target);
  }, [animate, offset, target]);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: offset.get() }));
  return (
    <AnimatedCircle
      cx={CENTER}
      cy={CENTER}
      r={RADIUS}
      stroke={stroke}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      transform={`rotate(-90 ${CENTER} ${CENTER})`}
      {...nativeProps}
      strokeDasharray={CIRCUMFERENCE}
      animatedProps={animatedProps}
    />
  );
}

export const ProgressCircle = Object.assign(ProgressCircleRoot, {
  Root: ProgressCircleRoot,
  Track: ProgressCircleTrack,
  TrackCircle: ProgressCircleTrackCircle,
  FillCircle: ProgressCircleFillCircle,
});

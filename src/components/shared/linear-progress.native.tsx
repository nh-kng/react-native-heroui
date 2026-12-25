import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { I18nManager, View, type LayoutChangeEvent } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { TextOptions, ViewOptions } from './platform-options.js';
import { resolveProgress, type ProgressInput, type ProgressState } from './progress-state.js';
import { EASE_OUT, useNativeMotion } from './use-native-motion.js';
import { cn, tv } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

type ProgressColor = 'default' | 'accent' | 'information' | 'success' | 'warning' | 'danger';
type ProgressSize = 'sm' | 'md' | 'lg';

interface RootProps extends ProgressInput {
  children?: ReactNode;
  className?: string;
  color?: ProgressColor;
  size?: ProgressSize;
  accessibilityLabel?: string;
  nativeProps?: ViewOptions<
    'accessibilityLabel' | 'accessibilityRole' | 'accessibilityValue' | 'role' | 'aria-label'
  >;
}

const styles = tv({
  slots: {
    track: 'relative w-full overflow-hidden bg-default',
    fill: 'absolute start-0 top-0 h-full',
  },
  variants: {
    size: {
      sm: { track: 'h-1 rounded-xs', fill: 'rounded-xs' },
      md: { track: 'h-2 rounded-sm', fill: 'rounded-sm' },
      lg: { track: 'h-3 rounded-md', fill: 'rounded-md' },
    },
    color: {
      default: { fill: 'bg-default-foreground' },
      accent: { fill: 'bg-accent' },
      information: { fill: 'bg-information' },
      success: { fill: 'bg-success' },
      warning: { fill: 'bg-warning' },
      danger: { fill: 'bg-danger' },
    },
  },
  defaultVariants: { size: 'md', color: 'accent' },
});

interface LinearProgressContext {
  state: ProgressState;
  color?: ProgressColor;
  size?: ProgressSize;
  trackWidth: number;
  setTrackWidth: (width: number) => void;
}

const INDETERMINATE_FRACTION = 0.4;

/** ProgressBar and Meter share every native part; only the component name and indeterminate input differ. */
export function createLinearProgress(name: string) {
  const Context = createContext<LinearProgressContext | null>(null);
  const useLinearProgress = () => {
    const context = useContext(Context);
    if (!context) throw new Error(`${name} parts must be used within a ${name}`);
    return context;
  };

  const Root = forwardRef<RNViewRef, RootProps>(function LinearProgress(
    { children, className, color, size, accessibilityLabel, nativeProps, ...input },
    ref
  ) {
    const { value, minValue, maxValue, isIndeterminate, valueLabel, formatOptions } = input;
    const [trackWidth, setTrackWidth] = useState(0);
    const state = useMemo(
      () =>
        resolveProgress({ value, minValue, maxValue, isIndeterminate, valueLabel, formatOptions }),
      [value, minValue, maxValue, isIndeterminate, valueLabel, formatOptions]
    );
    const context = useMemo(
      () => ({ state, color, size, trackWidth, setTrackWidth }),
      [state, color, size, trackWidth]
    );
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
          className={cn('w-full flex-row flex-wrap items-center justify-between gap-1', className)}>
          {children}
        </View>
      </Context>
    );
  });
  Root.displayName = name;

  const Output = forwardRef<
    RNTextRef,
    { children?: ReactNode; className?: string; nativeProps?: TextOptions }
  >(function LinearProgressOutput({ children, className, nativeProps }, ref) {
    const { state } = useLinearProgress();
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn('ms-auto text-sm font-medium text-foreground tabular-nums', className)}>
        {children ?? state.valueText}
      </HeroText>
    );
  });
  Output.displayName = `${name}.Output`;

  const Track = forwardRef<
    RNViewRef,
    { children?: ReactNode; className?: string; nativeProps?: ViewOptions }
  >(function LinearProgressTrack({ children, className, nativeProps }, ref) {
    const { size, setTrackWidth } = useLinearProgress();
    const onLayout = (event: LayoutChangeEvent) => {
      setTrackWidth(event.nativeEvent.layout.width);
      nativeProps?.onLayout?.(event);
    };
    return (
      <View
        {...nativeProps}
        ref={ref}
        onLayout={onLayout}
        className={styles({ size }).track({ className })}>
        {children}
      </View>
    );
  });
  Track.displayName = `${name}.Track`;

  const Fill = forwardRef<RNViewRef, { className?: string; nativeProps?: ViewOptions }>(
    function LinearProgressFill({ className, nativeProps }, ref) {
      const { state, color, size, trackWidth } = useLinearProgress();
      const { isIndeterminate, percentage } = state;
      const animate = useNativeMotion();
      const progress = useSharedValue(percentage);
      const sweep = useSharedValue(0);
      const fillWidth = trackWidth * INDETERMINATE_FRACTION;
      const direction = I18nManager.isRTL ? -1 : 1;

      useEffect(() => {
        progress.set(
          animate ? withTiming(percentage, { duration: 300, easing: EASE_OUT }) : percentage
        );
      }, [animate, percentage, progress]);

      useEffect(() => {
        if (!isIndeterminate || !animate || fillWidth <= 0) {
          sweep.set(0);
          return;
        }
        sweep.set(-fillWidth * direction);
        sweep.set(
          withRepeat(
            withTiming(fillWidth * 3.5 * direction, {
              duration: 1500,
              easing: Easing.bezier(0.65, 0, 0.35, 1),
            }),
            -1
          )
        );
        return () => cancelAnimation(sweep);
      }, [animate, direction, fillWidth, isIndeterminate, sweep]);

      const animated = useAnimatedStyle(() => ({
        width: isIndeterminate ? `${INDETERMINATE_FRACTION * 100}%` : `${progress.get()}%`,
        transform: [{ translateX: isIndeterminate ? sweep.get() : 0 }],
      }));
      return (
        <Animated.View
          {...nativeProps}
          ref={ref}
          className={styles({ size, color }).fill({ className })}
          style={[nativeProps?.style, animated]}
        />
      );
    }
  );
  Fill.displayName = `${name}.Fill`;

  return { Root, Output, Track, Fill };
}

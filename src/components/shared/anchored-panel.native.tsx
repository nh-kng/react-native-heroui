import { useEffect, useId, type ReactNode } from 'react';
import { BackHandler, Keyboard, Pressable, StyleSheet } from 'react-native';
import Animated, {
  measure,
  useAnimatedRef,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withTiming,
  type AnimatedRef,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { placePanel, type PanelFrame } from './panel-position.js';
import { EASE_OUT, useNativeMotion } from './use-native-motion.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { Portal } from '../../primitives/native/primitives/portal/index.js';

interface AnchoredPanelProps {
  children: ReactNode;
  className?: string;
  anchor: AnimatedRef<RNViewRef>;
  onDismiss: () => void;
  /** Covers the screen so a press outside closes the panel. Omit it to keep a text field usable. */
  hasBackdrop?: boolean;
}

const ENTER = { duration: 150, easing: EASE_OUT };
const EXIT = { duration: 100, easing: EASE_OUT };

const entering = () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.95 }] },
    animations: { opacity: withTiming(1, ENTER), transform: [{ scale: withTiming(1, ENTER) }] },
  };
};
const exiting = () => {
  'worklet';
  return {
    initialValues: { opacity: 1 },
    animations: { opacity: withTiming(0, EXIT) },
  };
};

/**
 * Matches its anchor's width and follows it every frame, so the panel stays attached while the
 * screen scrolls or the keyboard moves. It never takes focus away from a text field.
 */
export function AnchoredPanel(props: AnchoredPanelProps) {
  const name = useId();
  return (
    <Portal name={name}>
      <PanelLayer {...props} />
    </Portal>
  );
}

function PanelLayer({ children, className, anchor, onDismiss, hasBackdrop }: AnchoredPanelProps) {
  const hasMotion = useNativeMotion();
  const { top, bottom } = useSafeAreaInsets();
  const host = useAnimatedRef<RNViewRef>();
  const keyboardTop = useSharedValue(Infinity);
  const frame = useSharedValue<PanelFrame | null>(null);

  useEffect(() => {
    const metrics = Keyboard.metrics();
    if (Keyboard.isVisible() && metrics) keyboardTop.set(metrics.screenY);
    const show = Keyboard.addListener('keyboardDidShow', ({ endCoordinates }) =>
      keyboardTop.set(endCoordinates.screenY)
    );
    const hide = Keyboard.addListener('keyboardDidHide', () => keyboardTop.set(Infinity));
    return () => {
      show.remove();
      hide.remove();
    };
  }, [keyboardTop]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onDismiss();
      return true;
    });
    return () => subscription.remove();
  }, [onDismiss]);

  useFrameCallback(() => {
    const target = measure(anchor);
    const container = measure(host);
    if (!target || !container) return;
    const next = placePanel(target, container, keyboardTop.get(), { top, bottom });
    const current = frame.get();
    if (
      !current ||
      current.left !== next.left ||
      current.top !== next.top ||
      current.bottom !== next.bottom ||
      current.width !== next.width ||
      current.maxHeight !== next.maxHeight
    ) {
      frame.set(next);
    }
  });

  const style = useAnimatedStyle(() => {
    const position = frame.get();
    if (!position) return { opacity: 0 };
    const { left, width, maxHeight } = position;
    return position.top === undefined
      ? { opacity: 1, left, width, maxHeight, bottom: position.bottom, top: 'auto' }
      : { opacity: 1, left, width, maxHeight, top: position.top, bottom: 'auto' };
  });

  return (
    <Animated.View
      ref={host}
      collapsable={false}
      pointerEvents="box-none"
      style={StyleSheet.absoluteFill}>
      {hasBackdrop && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onDismiss}
          style={StyleSheet.absoluteFill}
        />
      )}
      <Animated.View style={[styles.panel, style]}>
        <Animated.View
          entering={hasMotion ? entering : undefined}
          exiting={hasMotion ? exiting : undefined}
          className={cn('shrink rounded-3xl bg-overlay shadow-overlay', className)}>
          {children}
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ panel: { position: 'absolute' } });

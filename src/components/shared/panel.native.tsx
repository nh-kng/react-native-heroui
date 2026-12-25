import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { I18nManager, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type EntryAnimationsValues,
  type ExitAnimationsValues,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { panelDirection, shouldDismissPanel } from './panel-drag.js';
import { CloseInsetContext, PanelCloseContext } from './panel-layout.native.js';
import type { BackdropVariant, PanelPlacement } from './panel-types.js';
import type { ViewOptions } from './platform-options.js';
import type { PressableElement } from './press-handler.js';
import { useControllableValue } from './use-controllable-value.js';
import { useNativeMotion } from './use-native-motion.js';
import { useDialogAnimation } from '../../primitives/native/components/dialog/dialog.animation.js';
import { Dialog, useDialog } from '../../primitives/native/components/dialog/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { PortalGestureRoot } from '../../primitives/native/helpers/internal/components/portal-gesture-root.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import * as DialogPrimitives from '../../primitives/native/primitives/dialog/index.js';

const EASE_DRAWER = Easing.bezier(0.32, 0.72, 0, 1);
const ENTER = { duration: 250, easing: EASE_DRAWER };
const EXIT = { duration: 200, easing: EASE_DRAWER };
const SNAP_BACK = { duration: 300, easing: EASE_DRAWER };

type PanGesture = ReturnType<typeof Gesture.Pan>;
interface PanelState {
  placement: PanelPlacement;
  handleGesture: PanGesture;
}
const PanelContext = createContext<PanelState | null>(null);

interface PanelRootProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/** Open state for an edge panel. It reuses the owned dialog portal, overlay, and focus rules. */
export function PanelRoot({ children, isOpen, defaultOpen = false, onOpenChange }: PanelRootProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  return (
    <PanelCloseContext value={() => setOpen(false)}>
      <Dialog isOpen={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    </PanelCloseContext>
  );
}

export function PanelTrigger({ children }: { children: PressableElement }) {
  return <Dialog.Trigger asChild>{children}</Dialog.Trigger>;
}

interface PanelContentProps {
  children?: ReactNode;
  className?: string;
  placement: PanelPlacement;
  variant?: BackdropVariant;
  isDismissable?: boolean;
  isDetached?: boolean;
  accessibilityLabel?: string;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
  forwardedRef: React.Ref<RNViewRef>;
}

const EDGE = {
  top: 'inset-x-0 top-0',
  bottom: 'inset-x-0 bottom-0',
  left: 'inset-y-0 left-0',
  right: 'inset-y-0 right-0',
} as const;

export function PanelContent(props: PanelContentProps) {
  const { isOpen, onOpenChange } = useDialog();
  const { progress } = useDialogAnimation();
  // Dialog.Content normally drives this value, and the overlay stays invisible until it is set.
  useEffect(() => {
    if (isOpen) progress.set(1);
  }, [isOpen, progress]);
  const { placement, variant = 'opaque', isDismissable = true } = props;
  return (
    <Dialog.Portal className="p-0">
      <Dialog.Overlay
        variant={variant === 'blur' ? 'blur' : 'default'}
        className={variant === 'transparent' ? 'bg-transparent' : undefined}
        isCloseOnPress={isDismissable}
      />
      <PanelCloseContext value={() => onOpenChange(false)}>
        <View pointerEvents="box-none" className={cn('absolute', EDGE[placement])}>
          <PortalGestureRoot>
            <PanelSurface {...props} close={() => onOpenChange(false)} />
          </PortalGestureRoot>
        </View>
      </PanelCloseContext>
    </Dialog.Portal>
  );
}

function PanelSurface({
  children,
  className,
  placement,
  isDismissable = true,
  isDetached = false,
  accessibilityLabel,
  nativeProps,
  forwardedRef,
  close,
}: PanelContentProps & { close: () => void }) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const hasMotion = useNativeMotion();
  const { isVertical, sign } = panelDirection(placement, I18nManager.isRTL);
  const size = useSharedValue(0);
  const offset = useSharedValue(0);

  const drag = () =>
    Gesture.Pan()
      .enabled(isDismissable)
      .onUpdate((event) => {
        const distance = (isVertical ? event.translationY : event.translationX) * sign;
        offset.set(Math.max(0, distance));
      })
      .onEnd((event) => {
        const velocity = (isVertical ? event.velocityY : event.velocityX) * sign;
        if (shouldDismissPanel(offset.get(), velocity, size.get())) scheduleOnRN(close);
        else offset.set(hasMotion ? withTiming(0, SNAP_BACK) : 0);
      });
  // A vertical panel drags from its handle so it never competes with a scrolling body.
  const handleGesture = drag();
  const surfaceGesture = drag()
    .enabled(isDismissable && !isVertical)
    .activeOffsetX([-8, 8]);

  const dragStyle = useAnimatedStyle(() => ({
    transform: isVertical
      ? [{ translateY: offset.get() * sign }]
      : [{ translateX: offset.get() * sign }],
  }));
  const entering = (values: EntryAnimationsValues) => {
    'worklet';
    const distance = (isVertical ? values.targetHeight : values.targetWidth) * sign;
    return isVertical
      ? {
          initialValues: { transform: [{ translateY: distance }] },
          animations: { transform: [{ translateY: withTiming(0, ENTER) }] },
        }
      : {
          initialValues: { transform: [{ translateX: distance }] },
          animations: { transform: [{ translateX: withTiming(0, ENTER) }] },
        };
  };
  const exiting = (values: ExitAnimationsValues) => {
    'worklet';
    const distance = (isVertical ? values.currentHeight : values.currentWidth) * sign;
    return isVertical
      ? {
          initialValues: { transform: [{ translateY: 0 }] },
          animations: { transform: [{ translateY: withTiming(distance, EXIT) }] },
        }
      : {
          initialValues: { transform: [{ translateX: 0 }] },
          animations: { transform: [{ translateX: withTiming(distance, EXIT) }] },
        };
  };
  const padding = 24;
  // A detached panel floats inside the safe area; an attached one extends under it.
  const gap = isDetached ? 8 : 0;
  const edges = {
    paddingHorizontal: gap,
    paddingTop: isDetached && placement !== 'bottom' ? Math.max(gap, insets.top) : gap,
    paddingBottom: isDetached && placement !== 'top' ? Math.max(gap, insets.bottom) : gap,
  };
  const topInset = placement === 'bottom' || isDetached ? 0 : insets.top;

  return (
    <PanelContext value={{ placement, handleGesture }}>
      <GestureDetector gesture={surfaceGesture}>
        <Animated.View
          collapsable={false}
          entering={hasMotion ? entering : undefined}
          exiting={hasMotion ? exiting : undefined}
          pointerEvents="box-none"
          onLayout={({ nativeEvent: { layout } }) =>
            size.set(isVertical ? layout.height : layout.width)
          }>
          <Animated.View style={[edges, dragStyle]} pointerEvents="box-none">
            <DialogPrimitives.Content
              {...nativeProps}
              ref={forwardedRef}
              role="dialog"
              aria-label={accessibilityLabel}
              isBackDismissDisabled={!isDismissable}
              className={cn(
                'bg-overlay shadow-overlay',
                placement === 'bottom' && 'rounded-t-2xl',
                placement === 'top' && 'rounded-b-2xl',
                isDetached && 'rounded-2xl',
                className
              )}
              style={[
                {
                  paddingTop: padding + topInset,
                  paddingBottom:
                    placement === 'top' || isDetached ? padding : padding + insets.bottom,
                  paddingHorizontal: padding,
                },
                isVertical
                  ? { maxHeight: window.height * 0.85 }
                  : {
                      height: window.height - edges.paddingTop - edges.paddingBottom,
                      width: Math.min(window.width >= 640 ? 384 : 320, window.width * 0.85),
                    },
                nativeProps?.style,
              ]}>
              <CloseInsetContext value={topInset}>{children}</CloseInsetContext>
            </DialogPrimitives.Content>
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </PanelContext>
  );
}

/** Adds the drag-to-dismiss gesture to a handle inside an edge panel. */
export function PanelHandleGesture({ children }: { children: React.ReactElement }) {
  const panel = useContext(PanelContext);
  if (!panel) throw new Error('A panel handle must be used within its content');
  return <GestureDetector gesture={panel.handleGesture}>{children}</GestureDetector>;
}

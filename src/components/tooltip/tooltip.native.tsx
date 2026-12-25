import { createContext, forwardRef, useContext, useEffect, useLayoutEffect, useRef } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import type { TooltipContentProps, TooltipProps, TooltipTriggerProps } from './tooltip.types.js';
import { Popover, usePopover } from '../../primitives/native/components/popover/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './tooltip.types.js';

interface TooltipContextValue {
  isOpen: boolean;
  isDisabled: boolean;
  delay: number;
  open: () => void;
  scheduleClose: () => void;
}
const TooltipContext = createContext<TooltipContextValue | null>(null);

function TooltipRoot({
  children,
  isOpen: isOpenProp,
  defaultOpen = false,
  onOpenChange,
  isDisabled = false,
  delay = 500,
  closeDelay = 1500,
  nativeProps,
}: TooltipProps) {
  const [open, setOpen] = useControllableValue(isOpenProp, defaultOpen, onOpenChange);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const isOpen = open && !isDisabled;
  const context = {
    isOpen,
    isDisabled,
    delay,
    open: () => {
      clearTimeout(timer.current);
      setOpen(true);
    },
    scheduleClose: () => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(false), closeDelay);
    },
  };
  return (
    <TooltipContext value={context}>
      <Popover {...nativeProps} presentation="popover" isOpen={isOpen} onOpenChange={setOpen}>
        {children}
      </Popover>
    </TooltipContext>
  );
}

function TooltipTrigger({ children }: TooltipTriggerProps) {
  const context = useContext(TooltipContext);
  if (!context) throw new Error('Tooltip.Trigger must be used within a Tooltip');
  const { isOpen, isDisabled, delay, open, scheduleClose } = context;
  const { setTriggerPosition } = usePopover();
  const anchor = useRef<RNViewRef>(null);
  const { width, height } = useWindowDimensions();
  useLayoutEffect(() => {
    if (!isOpen) return;
    anchor.current?.measure((_x, _y, anchorWidth, anchorHeight, pageX, pageY) => {
      setTriggerPosition({ width: anchorWidth, height: anchorHeight, pageX, pageY });
    });
  }, [isOpen, width, height, setTriggerPosition]);
  // An activated long press cancels the child's own press, so showing a tooltip never triggers it.
  const gesture = Gesture.LongPress()
    .enabled(!isDisabled)
    .minDuration(delay)
    .runOnJS(true)
    .onStart(open)
    .onEnd(scheduleClose);
  return (
    <GestureDetector gesture={gesture}>
      <View ref={anchor} collapsable={false} className="self-start">
        {children}
      </View>
    </GestureDetector>
  );
}

export type TooltipContentRef = RNViewRef;
const TooltipContent = forwardRef<TooltipContentRef, TooltipContentProps>(function TooltipContent(
  { children, className, placement = 'top', showArrow = false, nativeProps },
  ref
) {
  return (
    <Popover.Portal disableFullWindowOverlay>
      <Popover.Content
        offset={showArrow ? 7 : 3}
        {...nativeProps}
        ref={ref}
        presentation="popover"
        placement={placement}
        accessibilityLiveRegion="polite"
        className={cn('max-w-xs rounded-xl p-2', className)}>
        {showArrow && <Popover.Arrow width={12} height={8} />}
        {wrapNativeText(children, 'text-xs text-overlay-foreground')}
      </Popover.Content>
    </Popover.Portal>
  );
});

export const Tooltip = Object.assign(TooltipRoot, {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
});

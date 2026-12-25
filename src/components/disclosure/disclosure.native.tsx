import { createContext, forwardRef, useContext, useEffect, useState, type ReactNode } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import type {
  DisclosureBodyProps,
  DisclosureContentProps,
  DisclosureHeadingProps,
  DisclosureIndicatorProps,
  DisclosureProps,
  DisclosureTriggerProps,
} from './disclosure.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { ChevronDownIcon } from '../../primitives/native/helpers/internal/components/chevron-down-icon.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { DisclosureGroupStateContext } from '../shared/disclosure-group-context.js';
import { nativeViewPart, wrapNativeText } from '../shared/native-parts.js';
import { useControllableValue } from '../shared/use-controllable-value.js';
import { EASE_OUT, useNativeMotion } from '../shared/use-native-motion.js';

export type * from './disclosure.types.js';
export type DisclosureRootRef = RNViewRef;
export type DisclosureHeadingRef = RNViewRef;
export type DisclosureBodyRef = RNViewRef;

const PANEL_TIMING = { duration: 200, easing: EASE_OUT };
const INDICATOR_TIMING = { duration: 250, easing: EASE_OUT };

interface DisclosureState {
  isExpanded: boolean;
  isDisabled: boolean;
  toggle: () => void;
}
const StateContext = createContext<DisclosureState | null>(null);

function useDisclosureState() {
  const state = useContext(StateContext);
  if (!state) throw new Error('Disclosure parts must be used within a Disclosure');
  return state;
}

const DisclosureRoot = forwardRef<DisclosureRootRef, DisclosureProps>(function Disclosure(
  {
    children,
    className,
    id,
    isExpanded,
    defaultExpanded = false,
    onExpandedChange,
    isDisabled = false,
    nativeProps,
  },
  ref
) {
  const group = useContext(DisclosureGroupStateContext);
  if (group && id === undefined) {
    throw new Error('Disclosure requires an id inside DisclosureGroup');
  }
  const [ownExpanded, setOwnExpanded] = useControllableValue(
    isExpanded,
    defaultExpanded,
    onExpandedChange
  );
  const isGrouped = group !== null && id !== undefined;
  const expanded = isGrouped ? group.expandedKeys.has(id) : ownExpanded;
  const state = {
    isExpanded: expanded,
    isDisabled: isDisabled || (group?.isDisabled ?? false),
    toggle: () => {
      if (isGrouped) {
        group.toggle(id);
        onExpandedChange?.(!expanded);
      } else {
        setOwnExpanded(!expanded);
      }
    },
  };
  return (
    <StateContext value={state}>
      <View {...nativeProps} ref={ref} className={cn('relative', className)}>
        {children}
      </View>
    </StateContext>
  );
});

const DisclosureHeading = nativeViewPart<DisclosureHeadingProps>('Disclosure.Heading', '');

function DisclosureTrigger({
  children,
  className,
  onPress,
  accessibilityLabel,
  nativeProps,
}: DisclosureTriggerProps) {
  const { isExpanded, isDisabled, toggle } = useDisclosureState();
  return (
    <Pressable
      {...nativeProps}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ expanded: isExpanded, disabled: isDisabled }}
      disabled={isDisabled}
      onPress={() => {
        toggle();
        onPress?.();
      }}
      className={cn('flex-row items-center', isDisabled && 'opacity-disabled', className)}>
      {wrapNativeText(children, 'text-sm font-medium text-foreground')}
    </Pressable>
  );
}

function DisclosureContent({ children, className, nativeProps }: DisclosureContentProps) {
  const { isExpanded } = useDisclosureState();
  const hasMotion = useNativeMotion();
  const height = useSharedValue(0);
  const progress = useSharedValue(isExpanded ? 1 : 0);
  const [isMounted, setIsMounted] = useState(isExpanded);
  if (isExpanded && !isMounted) setIsMounted(true);
  useEffect(() => {
    progress.set(hasMotion ? withTiming(isExpanded ? 1 : 0, PANEL_TIMING) : isExpanded ? 1 : 0);
  }, [hasMotion, isExpanded, progress]);
  const style = useAnimatedStyle(() => ({
    height: height.get() * progress.get(),
    opacity: progress.get(),
  }));
  const measure = (event: LayoutChangeEvent) => height.set(event.nativeEvent.layout.height);
  return (
    <Animated.View
      {...nativeProps}
      accessibilityElementsHidden={!isExpanded}
      importantForAccessibility={isExpanded ? 'auto' : 'no-hide-descendants'}
      pointerEvents={isExpanded ? 'auto' : 'none'}
      style={[{ overflow: 'hidden' }, style, nativeProps?.style]}>
      {/* Absolute so the content keeps its natural height while the panel animates. */}
      <View onLayout={measure} className={cn('absolute inset-x-0 top-0', className)}>
        {isMounted ? (children as ReactNode) : null}
      </View>
    </Animated.View>
  );
}

const DisclosureBody = forwardRef<DisclosureBodyRef, DisclosureBodyProps>(function DisclosureBody(
  { children, className, nativeProps },
  ref
) {
  return (
    <View {...nativeProps} ref={ref} className={cn('p-2', className)}>
      {wrapNativeText(children, 'text-sm text-foreground')}
    </View>
  );
});

function DisclosureIndicator({ children, className, nativeProps }: DisclosureIndicatorProps) {
  const { isExpanded } = useDisclosureState();
  const hasMotion = useNativeMotion();
  const color = useThemeColor('foreground');
  const rotation = useSharedValue(isExpanded ? 1 : 0);
  useEffect(() => {
    rotation.set(hasMotion ? withTiming(isExpanded ? 1 : 0, INDICATOR_TIMING) : isExpanded ? 1 : 0);
  }, [hasMotion, isExpanded, rotation]);
  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.get() * -180}deg` }],
  }));
  return (
    <Animated.View
      {...nativeProps}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={cn('ms-auto shrink-0', className)}
      style={[style, nativeProps?.style]}>
      {children ?? <ChevronDownIcon size={16} color={color} />}
    </Animated.View>
  );
}

export const Disclosure = Object.assign(DisclosureRoot, {
  Root: DisclosureRoot,
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
  Body: DisclosureBody,
  Indicator: DisclosureIndicator,
});

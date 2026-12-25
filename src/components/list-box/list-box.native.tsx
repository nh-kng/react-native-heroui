import {
  Children,
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

import type {
  ListBoxItemDescriptionProps,
  ListBoxItemIndicatorProps,
  ListBoxItemProps,
  ListBoxItemTitleProps,
  ListBoxProps,
  ListBoxSectionLabelProps,
  ListBoxSectionProps,
} from './list-box.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { ListContext } from '../shared/list-context.js';
import { mapNativeText } from '../shared/native-parts.js';
import { toggleSelection } from '../shared/selection-state.js';
import { useControllableValue } from '../shared/use-controllable-value.js';
import { useNativeMotion } from '../shared/use-native-motion.js';

export type * from './list-box.types.js';
export type ListBoxRootRef = RNViewRef;
export type ListBoxItemRef = RNViewRef;
export type ListBoxItemTitleRef = RNTextRef;
export type ListBoxItemDescriptionRef = RNTextRef;
export type ListBoxSectionRef = RNViewRef;
export type ListBoxSectionLabelRef = RNTextRef;

const EMPTY: ReadonlySet<string> = new Set();
const always = () => true;

const ListBoxRoot = forwardRef<ListBoxRootRef, ListBoxProps>(function ListBox(
  {
    children,
    className,
    selectionMode = 'none',
    selectedKeys,
    defaultSelectedKeys = EMPTY,
    onSelectionChange,
    disallowEmptySelection,
    disabledKeys,
    onAction,
    emptyState,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const [selected, setSelected] = useControllableValue(
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange
  );
  const onPressItem = (key: string) => {
    if (selectionMode === 'none') {
      onAction?.(key);
      return;
    }
    const next = toggleSelection(selected, key, selectionMode, disallowEmptySelection);
    if (next !== selected) setSelected(next);
  };
  return (
    <ListContext
      value={{
        selectionMode,
        selectedKeys: selected,
        disabledKeys,
        isVisible: always,
        onPressItem,
      }}>
      <View
        {...nativeProps}
        ref={ref}
        role="list"
        accessibilityLabel={accessibilityLabel}
        className={cn('w-full gap-1 overflow-hidden p-1', className)}>
        {Children.count(children) === 0 ? emptyState : children}
      </View>
    </ListContext>
  );
});

interface ItemState {
  isSelected: boolean;
  isDanger: boolean;
  setHasIndicator: (hasIndicator: boolean) => void;
}
const ItemContext = createContext<ItemState | null>(null);
const SectionContext = createContext<((change: 1 | -1) => void) | null>(null);

function useItemState() {
  const item = useContext(ItemContext);
  if (!item) throw new Error('List item parts must be used within an Item');
  return item;
}

const isText = (children: ReactNode): children is string | number =>
  typeof children === 'string' || typeof children === 'number';

const ListBoxItem = forwardRef<ListBoxItemRef, ListBoxItemProps>(function ListBoxItem(
  { id, children, className, textValue, isDisabled, variant, onAction, nativeProps },
  ref
) {
  const list = useContext(ListContext);
  if (!list) throw new Error('List items must be used within a list');
  const reportToSection = useContext(SectionContext);
  const [hasIndicator, setHasIndicator] = useState(false);
  const isVisible = list.isVisible(id);
  useLayoutEffect(() => {
    if (!isVisible || !reportToSection) return;
    reportToSection(1);
    return () => reportToSection(-1);
  }, [isVisible, reportToSection]);
  if (!isVisible) return null;

  const isSelected = list.selectedKeys.has(id);
  const disabled = isDisabled || list.disabledKeys?.has(id);
  return (
    <ItemContext value={{ isSelected, isDanger: variant === 'danger', setHasIndicator }}>
      <Pressable
        {...nativeProps}
        ref={ref}
        role="option"
        accessibilityLabel={textValue ?? (isText(children) ? String(children) : undefined)}
        accessibilityState={{ disabled, selected: isSelected }}
        disabled={disabled}
        onPress={() => {
          onAction?.();
          list.onPressItem(id);
        }}
        className={cn(
          'min-h-9 w-full flex-row items-center justify-start gap-3 rounded-2xl px-2 py-1.5 active:scale-[0.98] active:bg-default',
          list.isInPopover && 'px-2.5',
          hasIndicator && 'pe-7',
          disabled && 'opacity-disabled',
          className
        )}>
        {mapNativeText(children, (text, key) => (
          <ListBoxItemTitle key={key}>{text}</ListBoxItemTitle>
        ))}
      </Pressable>
    </ItemContext>
  );
});

const AnimatedPath = Animated.createAnimatedComponent(Path);

function Checkmark({ isSelected, color }: { isSelected: boolean; color: string }) {
  const hasMotion = useNativeMotion();
  const offset = useSharedValue(isSelected ? 0 : 22);
  useEffect(() => {
    const target = isSelected ? 0 : 22;
    offset.set(hasMotion ? withTiming(target, { duration: 250 }) : target);
  }, [hasMotion, isSelected, offset]);
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: offset.get(),
    // A round cap would leave a dot behind once the line is fully retracted.
    strokeOpacity: offset.get() >= 22 ? 0 : 1,
  }));
  return (
    <Svg width={10} height={10} viewBox="0 0 17 18" fill="none">
      <AnimatedPath
        animatedProps={animatedProps}
        d="M1 9L7 14L15 4"
        stroke={color}
        strokeDasharray={22}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

function ListBoxItemIndicator({ children, className, nativeProps }: ListBoxItemIndicatorProps) {
  const { isSelected, isDanger, setHasIndicator } = useItemState();
  const [foreground, danger] = useThemeColor(['default-foreground', 'danger']);
  useLayoutEffect(() => {
    setHasIndicator(true);
    return () => setHasIndicator(false);
  }, [setHasIndicator]);
  return (
    <View
      {...nativeProps}
      pointerEvents="none"
      className={cn('absolute inset-y-0 end-2 w-4 items-center justify-center', className)}>
      {children === undefined ? (
        <Checkmark isSelected={isSelected} color={isDanger ? danger : foreground} />
      ) : (
        isSelected && children
      )}
    </View>
  );
}

const ListBoxItemTitle = forwardRef<ListBoxItemTitleRef, ListBoxItemTitleProps>(
  function ListBoxItemTitle({ children, className, nativeProps }, ref) {
    const { isDanger } = useItemState();
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn(
          'shrink text-start text-sm font-medium',
          isDanger ? 'text-danger' : 'text-foreground',
          className
        )}>
        {children}
      </HeroText>
    );
  }
);

const ListBoxItemDescription = forwardRef<ListBoxItemDescriptionRef, ListBoxItemDescriptionProps>(
  function ListBoxItemDescription({ children, className, nativeProps }, ref) {
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn('text-start text-xs text-muted', className)}>
        {children}
      </HeroText>
    );
  }
);

/** Hides itself when filtering leaves none of its items visible. */
const ListBoxSection = forwardRef<ListBoxSectionRef, ListBoxSectionProps>(function ListBoxSection(
  { children, className, nativeProps },
  ref
) {
  const [visibleItems, setVisibleItems] = useState(0);
  const [report] = useState(
    () => (change: 1 | -1) => setVisibleItems((current) => current + change)
  );
  return (
    <SectionContext value={report}>
      <View
        {...nativeProps}
        ref={ref}
        className={cn('w-full items-start', visibleItems === 0 && 'hidden', className)}>
        {children}
      </View>
    </SectionContext>
  );
});

const ListBoxSectionLabel = forwardRef<ListBoxSectionLabelRef, ListBoxSectionLabelProps>(
  function ListBoxSectionLabel({ children, className, nativeProps }, ref) {
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        accessibilityRole="header"
        className={cn(
          'w-full px-2 pt-1.5 pb-1 text-start text-xs font-medium text-muted',
          className
        )}>
        {children}
      </HeroText>
    );
  }
);

export const ListBox = Object.assign(ListBoxRoot, {
  Root: ListBoxRoot,
  Item: ListBoxItem,
  ItemIndicator: ListBoxItemIndicator,
  ItemTitle: ListBoxItemTitle,
  ItemDescription: ListBoxItemDescription,
  Section: ListBoxSection,
  SectionLabel: ListBoxSectionLabel,
});

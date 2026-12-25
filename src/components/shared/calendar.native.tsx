import {
  CalendarDate,
  DateFormatter,
  endOfMonth,
  getLocalTimeZone,
  isSameMonth,
  isToday,
  startOfMonth,
  toCalendarDate,
  today,
} from '@internationalized/date';
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { I18nManager, Pressable, ScrollView, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

import {
  clampDate,
  isOutOfRange,
  monthWeeks,
  yearsBetween,
  type DateValue,
  type RangePosition,
} from './calendar-state.js';
import type { CalendarBaseProps, CalendarGridBaseProps } from './calendar-types.js';
import type { PressableOptions, TextOptions, ViewOptions } from './platform-options.js';
import { useControllableValue } from './use-controllable-value.js';
import { useNativeLocale } from './use-native-locale.js';
import { EASE_OUT, useNativeMotion } from './use-native-motion.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

const DEFAULT_MIN = new CalendarDate(1900, 1, 1);
const DEFAULT_MAX = new CalendarDate(2099, 12, 31);
const UTC = 'UTC';
const YEAR_ROW = 36;

interface GridLayout {
  top: number;
  height: number;
}
interface CalendarState {
  locale: string;
  month: CalendarDate;
  visibleMonths: number;
  firstDayOfWeek: CalendarBaseProps['firstDayOfWeek'];
  minValue: DateValue;
  maxValue: DateValue;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRange: boolean;
  isYearPickerOpen: boolean;
  gridLayout: GridLayout | null;
  setGridLayout: (layout: GridLayout) => void;
  setYearPickerOpen: (isOpen: boolean) => void;
  showMonth: (date: CalendarDate) => void;
  position: (date: CalendarDate, weekday: number) => RangePosition;
  isUnavailable: (date: CalendarDate) => boolean;
  select: (date: CalendarDate) => void;
}
const CalendarContext = createContext<CalendarState | null>(null);
interface GridState {
  month: CalendarDate;
  day: DateFormatter;
  fullDate: DateFormatter;
}
const GridContext = createContext<GridState | null>(null);
const WeekdayContext = createContext(0);
const SelectedContext = createContext(false);

function useCalendar() {
  const calendar = useContext(CalendarContext);
  if (!calendar) throw new Error('Calendar parts must be used within a calendar');
  return calendar;
}

const useFormatter = (locale: string, options: Intl.DateTimeFormatOptions) => {
  const key = JSON.stringify(options);
  return useMemo(() => new DateFormatter(locale, JSON.parse(key)), [key, locale]);
};

interface CalendarFrameProps extends CalendarBaseProps {
  isRange: boolean;
  /** Decides the first visible month when no focused value is given. */
  selectedDate: DateValue | null;
  position: CalendarState['position'];
  isUnavailable: CalendarState['isUnavailable'];
  onSelect: (date: CalendarDate) => void;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
  forwardedRef: React.Ref<RNViewRef>;
}

export function CalendarFrame({
  children,
  className,
  minValue = DEFAULT_MIN,
  maxValue = DEFAULT_MAX,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  focusedValue,
  defaultFocusedValue,
  onFocusedChange,
  visibleMonths = 1,
  firstDayOfWeek,
  isYearPickerOpen: isYearPickerOpenProp,
  defaultYearPickerOpen = false,
  onYearPickerOpenChange,
  accessibilityLabel,
  isRange,
  selectedDate,
  position,
  isUnavailable,
  onSelect,
  nativeProps,
  forwardedRef,
}: CalendarFrameProps) {
  const locale = useNativeLocale();
  const [isYearPickerOpen, setYearPickerOpen] = useControllableValue(
    isYearPickerOpenProp,
    defaultYearPickerOpen,
    onYearPickerOpenChange
  );
  const [initial] = useState(() => {
    const start = defaultFocusedValue ?? selectedDate ?? today(getLocalTimeZone());
    return clampDate(toCalendarDate(start), minValue, maxValue);
  });
  const [focused, setFocused] = useControllableValue(focusedValue, initial, onFocusedChange);
  const [gridLayout, setGridLayout] = useState<GridLayout | null>(null);

  // A selection made outside the calendar brings its month into view.
  const selectedKey = selectedDate ? toCalendarDate(selectedDate).toString() : '';
  const [shownKey, setShownKey] = useState(selectedKey);
  const [pageStart, setPageStart] = useState(() => startOfMonth(focused));
  const pageEnd = endOfMonth(pageStart.add({ months: visibleMonths - 1 }));
  if (selectedKey !== shownKey) {
    setShownKey(selectedKey);
    if (selectedDate && focusedValue === undefined) {
      const day = toCalendarDate(selectedDate);
      if (isOutOfRange(day, pageStart, pageEnd)) setPageStart(startOfMonth(day));
    }
  }
  // A controlled focused day always decides the page.
  const month =
    focusedValue && isOutOfRange(focusedValue, pageStart, pageEnd)
      ? startOfMonth(focusedValue)
      : pageStart;

  const state: CalendarState = {
    locale,
    month,
    visibleMonths,
    firstDayOfWeek,
    minValue,
    maxValue,
    isDisabled,
    isReadOnly,
    isInvalid,
    isRange,
    isYearPickerOpen,
    gridLayout,
    setGridLayout,
    setYearPickerOpen,
    position,
    isUnavailable,
    showMonth: (date) => {
      const next = clampDate(date, minValue, maxValue);
      setPageStart(startOfMonth(next));
      setFocused(next);
    },
    select: (date) => {
      setFocused(date);
      onSelect(date);
    },
  };
  return (
    <CalendarContext value={state}>
      <View
        {...nativeProps}
        ref={forwardedRef}
        accessibilityLabel={accessibilityLabel}
        className={cn('w-63 max-w-63', isDisabled && 'opacity-disabled', className)}>
        {children}
      </View>
    </CalendarContext>
  );
}

interface ViewPartProps {
  children?: ReactNode;
  className?: string;
  nativeProps?: ViewOptions;
  forwardedRef?: React.Ref<RNViewRef>;
}

export function CalendarHeaderPart({
  children,
  className,
  nativeProps,
  forwardedRef,
}: ViewPartProps) {
  return (
    <View
      {...nativeProps}
      ref={forwardedRef}
      className={cn('flex-row items-center justify-between px-0.5 pb-4', className)}>
      {children}
    </View>
  );
}

function useHeadingText() {
  const { locale, month, visibleMonths } = useCalendar();
  const formatter = useFormatter(locale, { month: 'long', year: 'numeric', timeZone: UTC });
  const first = formatter.format(month.toDate(UTC));
  if (visibleMonths === 1) return first;
  return `${first} – ${formatter.format(month.add({ months: visibleMonths - 1 }).toDate(UTC))}`;
}

export function CalendarHeadingPart({
  className,
  nativeProps,
  forwardedRef,
}: {
  className?: string;
  nativeProps?: TextOptions;
  forwardedRef: React.Ref<React.ComponentRef<typeof HeroText>>;
}) {
  return (
    <HeroText
      {...nativeProps}
      ref={forwardedRef}
      accessibilityRole="header"
      accessibilityLiveRegion="polite"
      className={cn('flex-1 text-start text-sm font-medium text-foreground', className)}>
      {useHeadingText()}
    </HeroText>
  );
}

interface PressablePartProps {
  children?: ReactNode;
  className?: string;
  nativeProps?: PressableOptions;
  forwardedRef: React.Ref<RNViewRef>;
}

export function CalendarNavPart({
  children,
  className,
  nativeProps,
  forwardedRef,
  direction,
}: PressablePartProps & { direction: 1 | -1 }) {
  const calendar = useCalendar();
  const { month, visibleMonths, minValue, maxValue, isYearPickerOpen } = calendar;
  const color = useThemeColor('accent-soft-foreground');
  const edge = direction === 1 ? month.add({ months: visibleMonths }) : month.subtract({ days: 1 });
  const isDisabled = calendar.isDisabled || isOutOfRange(edge, minValue, maxValue);
  const pointsStart = (direction === -1) !== I18nManager.isRTL;
  return (
    <Pressable
      hitSlop={10}
      accessibilityLabel={direction === 1 ? 'Next' : 'Previous'}
      {...nativeProps}
      ref={forwardedRef}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled || isYearPickerOpen}
      onPress={() => calendar.showMonth(month.add({ months: direction * visibleMonths }))}
      className={cn(
        'size-6 items-center justify-center rounded-2xl active:scale-95 active:bg-default',
        isDisabled && 'opacity-disabled',
        isYearPickerOpen && 'opacity-0',
        className
      )}>
      {children ?? (
        <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
          <Path
            d={pointsStart ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5'}
            stroke={color}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      )}
    </Pressable>
  );
}

export function CalendarGridPart({
  children,
  className,
  monthOffset = 0,
  weekdayStyle = 'short',
  nativeProps,
  forwardedRef,
}: Omit<CalendarGridBaseProps, 'children'> & {
  children: (date: CalendarDate) => ReactElement;
  nativeProps?: ViewOptions;
  forwardedRef: React.Ref<RNViewRef>;
}) {
  const {
    locale,
    month: firstMonth,
    firstDayOfWeek,
    isYearPickerOpen,
    setGridLayout,
  } = useCalendar();
  const month = firstMonth.add({ months: monthOffset });
  const weeks = monthWeeks(month, locale, firstDayOfWeek);
  const weekday = useFormatter(locale, { weekday: weekdayStyle, timeZone: UTC });
  const weekdayName = useFormatter(locale, { weekday: 'long', timeZone: UTC });
  const day = useFormatter(locale, { day: 'numeric', timeZone: UTC });
  const fullDate = useFormatter(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: UTC,
  });
  return (
    <GridContext value={{ month, day, fullDate }}>
      <View
        {...nativeProps}
        ref={forwardedRef}
        onLayout={(event) => {
          nativeProps?.onLayout?.(event);
          const { y, height } = event.nativeEvent.layout;
          setGridLayout({ top: y, height });
        }}
        accessibilityElementsHidden={isYearPickerOpen}
        importantForAccessibility={isYearPickerOpen ? 'no-hide-descendants' : 'auto'}
        pointerEvents={isYearPickerOpen ? 'none' : 'auto'}
        className={cn('w-full', isYearPickerOpen && 'opacity-0', className)}>
        <View className="flex-row pb-1">
          {weeks[0]?.map((date) => (
            <HeroText
              key={date.toString()}
              numberOfLines={1}
              accessibilityLabel={weekdayName.format(date.toDate(UTC))}
              className="flex-1 pb-2 text-center text-xs font-medium text-muted">
              {weekday.format(date.toDate(UTC))}
            </HeroText>
          ))}
        </View>
        {weeks.map((week) => (
          <View key={week[0]?.toString()} className="flex-row">
            {week.map((date, index) => (
              <WeekdayContext key={date.toString()} value={index}>
                <View className="flex-1">{children(date)}</View>
              </WeekdayContext>
            ))}
          </View>
        ))}
      </View>
    </GridContext>
  );
}

export function CalendarCellPart({
  date,
  children,
  className,
  nativeProps,
  forwardedRef,
}: PressablePartProps & { date: CalendarDate }) {
  const calendar = useCalendar();
  const grid = useContext(GridContext);
  const weekday = useContext(WeekdayContext);
  if (!grid) throw new Error('Calendar cells must be used within a grid');
  const { isRange, isInvalid } = calendar;
  const isOutsideMonth = !isSameMonth(date, grid.month);
  const isOutside = isOutOfRange(date, calendar.minValue, calendar.maxValue);
  const isUnavailable = !isOutside && calendar.isUnavailable(date);
  const { isSelected, isStart, isEnd, isBandStart, isBandEnd } = calendar.position(date, weekday);
  const isCurrent = isToday(date, getLocalTimeZone());
  const isBlocked = isOutside || isUnavailable || calendar.isDisabled;
  const isPressable = !isBlocked && !isOutsideMonth && !calendar.isReadOnly;
  // A range marks its ends like a single choice and bands the days between them.
  const isMarked = !isOutsideMonth && (isRange ? isStart || isEnd : isSelected);
  const isBand = isRange && isSelected && !isOutsideMonth;

  const label = grid.day.format(date.toDate(UTC));
  const textClass = cn(
    'text-center text-sm font-medium',
    isMarked
      ? isInvalid
        ? 'text-danger-foreground'
        : 'text-accent-foreground'
      : isOutsideMonth
        ? 'text-muted'
        : isCurrent
          ? 'text-accent-soft-foreground'
          : 'text-foreground',
    isBlocked && !isOutsideMonth && !calendar.isDisabled && 'line-through'
  );
  return (
    <View
      className={cn(
        'relative',
        isRange && 'my-0.5',
        isBand && (isInvalid ? 'bg-danger-soft' : 'bg-accent-soft'),
        isBand && isBandStart && 'rounded-s-lg',
        isBand && isBandEnd && 'rounded-e-lg',
        isBand && isStart && 'rounded-s-3xl',
        isBand && isEnd && 'rounded-e-3xl'
      )}>
      <Pressable
        {...nativeProps}
        ref={forwardedRef}
        accessibilityRole="button"
        accessibilityLabel={`${isCurrent ? 'Today, ' : ''}${grid.fullDate.format(date.toDate(UTC))}`}
        accessibilityState={{ disabled: !isPressable, selected: isSelected }}
        accessibilityElementsHidden={isOutsideMonth}
        importantForAccessibility={isOutsideMonth ? 'no-hide-descendants' : 'auto'}
        disabled={!isPressable}
        onPress={() => calendar.select(date)}
        className={cn(
          'aspect-square w-full items-center justify-center rounded-3xl',
          isRange ? 'active:scale-90' : 'active:scale-95',
          !isMarked && 'active:bg-default',
          isCurrent && !isMarked && 'bg-accent-soft',
          isMarked && (isInvalid ? 'bg-danger' : 'bg-accent active:bg-accent-hover'),
          isOutsideMonth && 'opacity-50',
          isOutsideMonth && isSelected && !isRange && 'bg-default',
          isBlocked && !isOutsideMonth && !calendar.isDisabled && 'opacity-disabled',
          className
        )}>
        <SelectedContext value={isMarked}>
          {Children.map(children ?? label, (child) =>
            typeof child === 'string' || typeof child === 'number' ? (
              <HeroText className={textClass}>{child}</HeroText>
            ) : (
              child
            )
          )}
        </SelectedContext>
      </Pressable>
    </View>
  );
}

export function CalendarCellIndicatorPart({ className, nativeProps }: ViewPartProps) {
  const isSelected = useContext(SelectedContext);
  return (
    <View
      {...nativeProps}
      pointerEvents="none"
      className="absolute inset-x-0 bottom-1 items-center">
      <View
        className={cn(
          'size-[3px] rounded-xs',
          isSelected ? 'bg-accent-foreground' : 'bg-muted',
          className
        )}
      />
    </View>
  );
}

export function CalendarYearTriggerPart({
  className,
  nativeProps,
  forwardedRef,
}: PressablePartProps) {
  const { isDisabled, isYearPickerOpen, setYearPickerOpen } = useCalendar();
  const color = useThemeColor('accent-soft-foreground');
  const hasMotion = useNativeMotion();
  const turn = useSharedValue(isYearPickerOpen ? 90 : 0);
  useEffect(() => {
    const target = isYearPickerOpen ? 90 : 0;
    turn.set(hasMotion ? withTiming(target, { duration: 150, easing: EASE_OUT }) : target);
  }, [hasMotion, isYearPickerOpen, turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get()}deg` }] }));
  const heading = useHeadingText();
  return (
    <Pressable
      accessibilityHint="Opens the year picker"
      {...nativeProps}
      ref={forwardedRef}
      accessibilityRole="button"
      accessibilityLabel={heading}
      accessibilityState={{ disabled: isDisabled, expanded: isYearPickerOpen }}
      disabled={isDisabled}
      onPress={() => setYearPickerOpen(!isYearPickerOpen)}
      className={cn('flex-1 flex-row items-center justify-start gap-1 rounded-lg', className)}>
      <HeroText
        className={cn(
          'text-sm font-medium',
          isYearPickerOpen ? 'text-accent-soft-foreground' : 'text-foreground'
        )}>
        {heading}
      </HeroText>
      <Animated.View style={style}>
        <Svg
          width={12}
          height={12}
          viewBox="0 0 16 16"
          fill="none"
          style={I18nManager.isRTL ? { transform: [{ scaleX: -1 }] } : undefined}>
          <Path
            d="M6 3.5L10.5 8L6 12.5"
            stroke={color}
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Animated.View>
    </Pressable>
  );
}

export function CalendarYearGridPart({ className, nativeProps }: ViewPartProps) {
  const calendar = useCalendar();
  const { gridLayout, isYearPickerOpen, locale, month } = calendar;
  const hasMotion = useNativeMotion();
  const formatter = useFormatter(locale, { year: 'numeric', timeZone: UTC });
  if (!isYearPickerOpen || !gridLayout) return null;
  const years = yearsBetween(calendar.minValue, calendar.maxValue);
  const row = Math.floor(years.indexOf(month.year) / 3);
  const offset = Math.max(0, row * YEAR_ROW - (gridLayout.height - YEAR_ROW) / 2);
  return (
    <Animated.View
      entering={hasMotion ? FadeIn.duration(150) : undefined}
      exiting={hasMotion ? FadeOut.duration(150) : undefined}
      style={{ position: 'absolute', insetInline: 0, ...gridLayout }}>
      <ScrollView
        {...nativeProps}
        contentOffset={{ x: 0, y: offset }}
        className={className}
        contentContainerClassName="flex-row flex-wrap p-1">
        {years.map((year) => {
          const isSelected = year === month.year;
          return (
            <View key={year} className="w-1/3 p-0.5">
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected, disabled: calendar.isDisabled }}
                disabled={calendar.isDisabled}
                onPress={() => {
                  calendar.showMonth(month.set({ year }));
                  calendar.setYearPickerOpen(false);
                }}
                className={cn(
                  'h-8 items-center justify-center rounded-3xl px-2.5',
                  isSelected ? 'bg-accent active:bg-accent-hover' : 'active:bg-default'
                )}>
                <HeroText
                  className={cn(
                    'text-sm font-medium',
                    isSelected ? 'text-accent-foreground' : 'text-foreground'
                  )}>
                  {formatter.format(new CalendarDate(year, 6, 15).toDate(UTC))}
                </HeroText>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}

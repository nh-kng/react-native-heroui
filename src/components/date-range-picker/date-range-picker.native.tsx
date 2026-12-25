import { createContext, forwardRef, useContext, useState } from 'react';

import type {
  DateRangePickerContentProps,
  DateRangePickerGroupProps,
  DateRangePickerInputProps,
  DateRangePickerProps,
  DateRangePickerRangeSeparatorProps,
  DateRangePickerTriggerProps,
} from './date-range-picker.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { RangeCalendar } from '../range-calendar/range-calendar.native.js';
import { rangeValueKey, type DateRange, type DateValue } from '../shared/calendar-state.js';
import {
  PickerContent,
  PickerGroup,
  PickerRoot,
  PickerTrigger,
} from '../shared/date-picker.native.js';
import { withTimeFor } from '../shared/date-segments.js';
import { RangePickerStateContext } from '../shared/picker-context.js';
import {
  isFieldOutOfRange,
  SegmentEditor,
  type SegmentInputState,
} from '../shared/segment-field.native.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './date-range-picker.types.js';
export type DateRangePickerRootRef = RNViewRef;
export type DateRangePickerGroupRef = RNViewRef;
export type DateRangePickerInputRef = RNViewRef;
export type DateRangePickerTriggerRef = RNViewRef;
export type DateRangePickerContentRef = RNViewRef;

interface PickerFieldState {
  ends: { start: DateValue | null; end: DateValue | null };
  setEnd: (part: 'start' | 'end', value: DateValue | null) => void;
  segments: Omit<SegmentInputState, 'value' | 'onValueChange'>;
  calendar: NonNullable<React.ContextType<typeof RangePickerStateContext>>;
  firstDayOfWeek: DateRangePickerProps['firstDayOfWeek'];
}
const DateRangePickerContext = createContext<PickerFieldState | null>(null);

function useDateRangePicker() {
  const state = useContext(DateRangePickerContext);
  if (!state) throw new Error('DateRangePicker parts must be used within a DateRangePicker');
  return state;
}

const DateRangePickerRoot = forwardRef<DateRangePickerRootRef, DateRangePickerProps>(
  function DateRangePicker(
    {
      children,
      className,
      value: valueProp,
      defaultValue = null,
      onValueChange,
      isOpen,
      defaultOpen = false,
      onOpenChange,
      minValue,
      maxValue,
      isDateUnavailable,
      allowsNonContiguousRanges,
      granularity,
      hourCycle,
      shouldForceLeadingZeros,
      shouldCloseOnSelect = true,
      firstDayOfWeek,
      isDisabled = false,
      isInvalid: isInvalidProp = false,
      isRequired = false,
      isReadOnly = false,
      fullWidth = false,
      variant = 'primary',
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const [value, setValue] = useControllableValue<DateRange | null>(
      valueProp,
      defaultValue,
      onValueChange
    );
    const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
    const key = rangeValueKey(value);
    // One filled end is kept here until the other one completes the range.
    const [partial, setPartial] = useState<{
      key: string;
      start: DateValue | null;
      end: DateValue | null;
    }>({
      key,
      start: null,
      end: null,
    });
    if (partial.key !== key) setPartial({ key, start: null, end: null });
    const ends = value ?? (partial.key === key ? partial : { start: null, end: null });
    const setEnd = (part: 'start' | 'end', next: DateValue | null) => {
      const start = part === 'start' ? next : ends.start;
      const end = part === 'end' ? next : ends.end;
      setPartial({ key: start && end ? key : rangeValueKey(null), start, end });
      if (start && end) setValue({ start, end });
      else if (value) setValue(null);
    };
    const isOutside =
      isFieldOutOfRange(ends.start, minValue, maxValue) ||
      isFieldOutOfRange(ends.end, minValue, maxValue) ||
      (ends.start !== null && ends.end !== null && ends.start.compare(ends.end) > 0);
    const isInvalid = isInvalidProp || isOutside;
    const state: PickerFieldState = {
      ends,
      setEnd,
      firstDayOfWeek,
      segments: {
        kind: 'date',
        granularity,
        hourCycle,
        shouldForceLeadingZeros,
        isDisabled,
        isInvalid,
        isReadOnly,
        accessibilityLabel,
      },
      calendar: {
        value,
        minValue,
        maxValue,
        isDisabled,
        isReadOnly,
        isInvalid,
        isDateUnavailable,
        allowsNonContiguousRanges,
        onValueChange: (picked) => {
          const next = {
            start: withTimeFor(picked.start, granularity),
            end: withTimeFor(picked.end, granularity),
          };
          setPartial({ key, start: null, end: null });
          setValue(next);
          if (shouldCloseOnSelect) setOpen(false);
        },
      },
    };
    return (
      <DateRangePickerContext value={state}>
        <PickerRoot
          nativeProps={nativeProps}
          forwardedRef={ref}
          className={className}
          fullWidth={fullWidth}
          isOpen={open}
          onOpenChange={setOpen}
          isRequired={isRequired}
          isReadOnly={isReadOnly}
          fieldStyle={{ variant, isDisabled, isInvalid }}>
          {children}
        </PickerRoot>
      </DateRangePickerContext>
    );
  }
);

const DateRangePickerGroup = forwardRef<DateRangePickerGroupRef, DateRangePickerGroupProps>(
  function DateRangePickerGroup({ webProps: _webProps, ...props }, ref) {
    return <PickerGroup {...props} forwardedRef={ref} />;
  }
);

const DateRangePickerInput = forwardRef<DateRangePickerInputRef, DateRangePickerInputProps>(
  function DateRangePickerInput({ part, className, nativeProps }, ref) {
    const { ends, setEnd, segments } = useDateRangePicker();
    return (
      <SegmentEditor
        {...segments}
        nativeProps={nativeProps}
        forwardedRef={ref}
        className={cn(part === 'start' ? 'flex-none pe-0' : 'ps-0', className)}
        accessibilityLabel={[segments.accessibilityLabel, part].filter(Boolean).join(', ')}
        value={ends[part]}
        onValueChange={(next) => {
          if (next === null || 'year' in next) setEnd(part, next);
        }}
      />
    );
  }
);

function DateRangePickerRangeSeparator({
  children = '–',
  className,
  nativeProps,
}: DateRangePickerRangeSeparatorProps) {
  return (
    <HeroText {...nativeProps} className={cn('px-1 text-base text-field-placeholder', className)}>
      {children}
    </HeroText>
  );
}

const DateRangePickerTrigger = forwardRef<DateRangePickerTriggerRef, DateRangePickerTriggerProps>(
  function DateRangePickerTrigger({ webProps: _webProps, ...props }, ref) {
    return <PickerTrigger {...props} forwardedRef={ref} />;
  }
);

const DateRangePickerContent = forwardRef<DateRangePickerContentRef, DateRangePickerContentProps>(
  function DateRangePickerContent({ webProps: _webProps, children, ...props }, ref) {
    const { calendar, firstDayOfWeek } = useDateRangePicker();
    return (
      <PickerContent {...props} forwardedRef={ref}>
        {/* The portal sits outside the picker's tree, so its state is provided here. */}
        <RangePickerStateContext value={calendar}>
          {children ?? <RangeCalendar firstDayOfWeek={firstDayOfWeek} />}
        </RangePickerStateContext>
      </PickerContent>
    );
  }
);

export const DateRangePicker = Object.assign(DateRangePickerRoot, {
  Root: DateRangePickerRoot,
  Group: DateRangePickerGroup,
  Input: DateRangePickerInput,
  RangeSeparator: DateRangePickerRangeSeparator,
  Trigger: DateRangePickerTrigger,
  Content: DateRangePickerContent,
});

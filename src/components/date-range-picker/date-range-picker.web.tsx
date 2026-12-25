import { toCalendarDate } from '@internationalized/date';
import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  DateRangePickerContentProps,
  DateRangePickerGroupProps,
  DateRangePickerInputProps,
  DateRangePickerProps,
  DateRangePickerRangeSeparatorProps,
  DateRangePickerTriggerProps,
} from './date-range-picker.types.js';
import { DateField } from '../../primitives/web/components/date-field/index.js';
import * as W from '../../primitives/web/components/date-range-picker/index.js';
import { cn } from '../../styles/web/index.js';
import { RangeCalendar } from '../range-calendar/range-calendar.web.js';
import type { DateValue } from '../shared/calendar-state.js';
import { resolveWebField } from '../shared/field-variant.js';
import { PickerLimitsContext } from '../shared/picker-limits-context.js';

export type * from './date-range-picker.types.js';

const FieldStyleContext = createContext<Pick<DateRangePickerProps, 'variant' | 'fullWidth'>>({});

export type DateRangePickerRootRef = HTMLDivElement;
const DateRangePickerRoot = forwardRef<DateRangePickerRootRef, DateRangePickerProps>(
  function DateRangePicker(
    {
      children,
      className,
      value,
      defaultValue,
      onValueChange,
      isOpen,
      defaultOpen,
      onOpenChange,
      minValue,
      maxValue,
      isDateUnavailable,
      allowsNonContiguousRanges,
      granularity,
      hourCycle,
      shouldForceLeadingZeros,
      shouldCloseOnSelect,
      firstDayOfWeek,
      isDisabled,
      isInvalid,
      isRequired,
      isReadOnly,
      fullWidth,
      variant,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <FieldStyleContext value={{ variant, fullWidth }}>
        <PickerLimitsContext value={{ minValue, maxValue }}>
          <W.DateRangePicker<DateValue>
            {...webProps}
            ref={ref}
            className={cn(fullWidth && 'w-full', className)}
            aria-label={accessibilityLabel}
            value={value}
            defaultValue={defaultValue}
            onChange={onValueChange}
            isOpen={isOpen}
            defaultOpen={defaultOpen}
            onOpenChange={onOpenChange}
            minValue={minValue}
            maxValue={maxValue}
            isDateUnavailable={
              isDateUnavailable &&
              ((date, anchor) => isDateUnavailable(toCalendarDate(date), anchor))
            }
            allowsNonContiguousRanges={allowsNonContiguousRanges}
            granularity={granularity}
            hourCycle={hourCycle}
            shouldForceLeadingZeros={shouldForceLeadingZeros}
            shouldCloseOnSelect={shouldCloseOnSelect}
            firstDayOfWeek={firstDayOfWeek}
            isDisabled={isDisabled}
            isInvalid={isInvalid}
            isRequired={isRequired}
            isReadOnly={isReadOnly}>
            {children}
          </W.DateRangePicker>
        </PickerLimitsContext>
      </FieldStyleContext>
    );
  }
);

export type DateRangePickerGroupRef = HTMLDivElement;
const DateRangePickerGroup = forwardRef<DateRangePickerGroupRef, DateRangePickerGroupProps>(
  function DateRangePickerGroup({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const { variant, fullWidth } = useContext(FieldStyleContext);
    return (
      <DateField.Group
        {...webProps}
        {...resolveWebField(variant, className)}
        fullWidth={fullWidth}
        ref={ref}>
        {children}
      </DateField.Group>
    );
  }
);

export type DateRangePickerInputRef = HTMLDivElement;
const DateRangePickerInput = forwardRef<DateRangePickerInputRef, DateRangePickerInputProps>(
  function DateRangePickerInput({ part, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <DateField.Input {...webProps} ref={ref} slot={part} className={className}>
        {(segment) => <DateField.Segment segment={segment} />}
      </DateField.Input>
    );
  }
);

export type DateRangePickerTriggerRef = ComponentRef<typeof W.DateRangePicker.Trigger>;
const DateRangePickerTrigger = forwardRef<DateRangePickerTriggerRef, DateRangePickerTriggerProps>(
  function DateRangePickerTrigger(
    { children, className, accessibilityLabel, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <DateField.Suffix>
        <W.DateRangePicker.Trigger
          {...webProps}
          ref={ref}
          className={className}
          aria-label={accessibilityLabel}>
          {children ?? <W.DateRangePicker.TriggerIndicator />}
        </W.DateRangePicker.Trigger>
      </DateField.Suffix>
    );
  }
);

export type DateRangePickerContentRef = ComponentRef<typeof W.DateRangePicker.Popover>;
const DateRangePickerContent = forwardRef<DateRangePickerContentRef, DateRangePickerContentProps>(
  function DateRangePickerContent(
    { children, className, placement, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.DateRangePicker.Popover
        {...webProps}
        ref={ref}
        className={className}
        placement={placement}>
        {children ?? <RangeCalendar />}
      </W.DateRangePicker.Popover>
    );
  }
);

function DateRangePickerRangeSeparator({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: DateRangePickerRangeSeparatorProps) {
  return (
    <W.DateRangePicker.RangeSeparator {...webProps} className={className}>
      {children}
    </W.DateRangePicker.RangeSeparator>
  );
}

export const DateRangePicker = Object.assign(DateRangePickerRoot, {
  Root: DateRangePickerRoot,
  Group: DateRangePickerGroup,
  Input: DateRangePickerInput,
  RangeSeparator: DateRangePickerRangeSeparator,
  Trigger: DateRangePickerTrigger,
  Content: DateRangePickerContent,
});

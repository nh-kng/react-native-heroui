import { toCalendarDate } from '@internationalized/date';
import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  DatePickerContentProps,
  DatePickerGroupProps,
  DatePickerInputProps,
  DatePickerProps,
  DatePickerTriggerProps,
} from './date-picker.types.js';
import { DateField } from '../../primitives/web/components/date-field/index.js';
import * as W from '../../primitives/web/components/date-picker/index.js';
import { cn } from '../../styles/web/index.js';
import { Calendar } from '../calendar/calendar.web.js';
import type { DateValue } from '../shared/calendar-state.js';
import { resolveWebField } from '../shared/field-variant.js';
import { PickerLimitsContext } from '../shared/picker-limits-context.js';

export type * from './date-picker.types.js';

const FieldStyleContext = createContext<Pick<DatePickerProps, 'variant' | 'fullWidth'>>({});

export type DatePickerRootRef = HTMLDivElement;
const DatePickerRoot = forwardRef<DatePickerRootRef, DatePickerProps>(function DatePicker(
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
        <W.DatePicker<DateValue>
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
            isDateUnavailable && ((date) => isDateUnavailable(toCalendarDate(date)))
          }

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
        </W.DatePicker>
      </PickerLimitsContext>
    </FieldStyleContext>
  );
});

export type DatePickerGroupRef = HTMLDivElement;
const DatePickerGroup = forwardRef<DatePickerGroupRef, DatePickerGroupProps>(
  function DatePickerGroup({ children, className, webProps, nativeProps: _nativeProps }, ref) {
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

export type DatePickerInputRef = HTMLDivElement;
const DatePickerInput = forwardRef<DatePickerInputRef, DatePickerInputProps>(
  function DatePickerInput({ className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <DateField.Input {...webProps} ref={ref} className={className}>
        {(segment) => <DateField.Segment segment={segment} />}
      </DateField.Input>
    );
  }
);

export type DatePickerTriggerRef = ComponentRef<typeof W.DatePicker.Trigger>;
const DatePickerTrigger = forwardRef<DatePickerTriggerRef, DatePickerTriggerProps>(
  function DatePickerTrigger(
    { children, className, accessibilityLabel, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <DateField.Suffix>
        <W.DatePicker.Trigger
          {...webProps}
          ref={ref}
          className={className}
          aria-label={accessibilityLabel}>
          {children ?? <W.DatePicker.TriggerIndicator />}
        </W.DatePicker.Trigger>
      </DateField.Suffix>
    );
  }
);

export type DatePickerContentRef = ComponentRef<typeof W.DatePicker.Popover>;
const DatePickerContent = forwardRef<DatePickerContentRef, DatePickerContentProps>(
  function DatePickerContent(
    { children, className, placement, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.DatePicker.Popover {...webProps} ref={ref} className={className} placement={placement}>
        {children ?? <Calendar />}
      </W.DatePicker.Popover>
    );
  }
);

export const DatePicker = Object.assign(DatePickerRoot, {
  Root: DatePickerRoot,
  Group: DatePickerGroup,
  Input: DatePickerInput,
  Trigger: DatePickerTrigger,
  Content: DatePickerContent,
});

import { createContext, forwardRef, useContext } from 'react';

import type {
  DatePickerContentProps,
  DatePickerGroupProps,
  DatePickerInputProps,
  DatePickerProps,
  DatePickerTriggerProps,
} from './date-picker.types.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { Calendar } from '../calendar/calendar.native.js';
import type { DateValue } from '../shared/calendar-state.js';
import {
  PickerContent,
  PickerGroup,
  PickerRoot,
  PickerTrigger,
} from '../shared/date-picker.native.js';
import { withTimeFor } from '../shared/date-segments.js';
import { DatePickerStateContext } from '../shared/picker-context.js';
import {
  isFieldOutOfRange,
  SegmentEditor,
  type SegmentInputState,
} from '../shared/segment-field.native.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './date-picker.types.js';
export type DatePickerRootRef = RNViewRef;
export type DatePickerGroupRef = RNViewRef;
export type DatePickerInputRef = RNViewRef;
export type DatePickerTriggerRef = RNViewRef;
export type DatePickerContentRef = RNViewRef;

interface PickerFieldState {
  value: DateValue | null;
  setValue: (value: DateValue | null) => void;
  segments: Omit<SegmentInputState, 'value' | 'onValueChange'>;
  calendar: NonNullable<React.ContextType<typeof DatePickerStateContext>>;
  firstDayOfWeek: DatePickerProps['firstDayOfWeek'];
}
const DatePickerContext = createContext<PickerFieldState | null>(null);

function useDatePicker() {
  const state = useContext(DatePickerContext);
  if (!state) throw new Error('DatePicker parts must be used within a DatePicker');
  return state;
}

const DatePickerRoot = forwardRef<DatePickerRootRef, DatePickerProps>(function DatePicker(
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
  const [value, setValue] = useControllableValue<DateValue | null>(
    valueProp,
    defaultValue,
    onValueChange
  );
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  const isOutside = isFieldOutOfRange(value, minValue, maxValue);
  const isInvalid = isInvalidProp || isOutside;
  const state: PickerFieldState = {
    value,
    setValue,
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

      onValueChange: (picked) => {
        const next = withTimeFor(picked, granularity);
        setValue(next);
        if (shouldCloseOnSelect) setOpen(false);
      },
    },
  };
  return (
    <DatePickerContext value={state}>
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
    </DatePickerContext>
  );
});

const DatePickerGroup = forwardRef<DatePickerGroupRef, DatePickerGroupProps>(
  function DatePickerGroup({ webProps: _webProps, ...props }, ref) {
    return <PickerGroup {...props} forwardedRef={ref} />;
  }
);

const DatePickerInput = forwardRef<DatePickerInputRef, DatePickerInputProps>(
  function DatePickerInput({ className, nativeProps }, ref) {
    const { value, setValue, segments } = useDatePicker();
    return (
      <SegmentEditor
        {...segments}
        nativeProps={nativeProps}
        forwardedRef={ref}
        className={className}
        value={value}
        onValueChange={(next) => {
          if (next === null || 'year' in next) setValue(next);
        }}
      />
    );
  }
);

const DatePickerTrigger = forwardRef<DatePickerTriggerRef, DatePickerTriggerProps>(
  function DatePickerTrigger({ webProps: _webProps, ...props }, ref) {
    return <PickerTrigger {...props} forwardedRef={ref} />;
  }
);

const DatePickerContent = forwardRef<DatePickerContentRef, DatePickerContentProps>(
  function DatePickerContent({ webProps: _webProps, children, ...props }, ref) {
    const { calendar, firstDayOfWeek } = useDatePicker();
    return (
      <PickerContent {...props} forwardedRef={ref}>
        {/* The portal sits outside the picker's tree, so its state is provided here. */}
        <DatePickerStateContext value={calendar}>
          {children ?? <Calendar firstDayOfWeek={firstDayOfWeek} />}
        </DatePickerStateContext>
      </PickerContent>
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

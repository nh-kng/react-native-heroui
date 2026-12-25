import { isSameDay, toCalendarDate } from '@internationalized/date';
import { forwardRef, useContext } from 'react';

import type {
  CalendarCellProps,
  CalendarCellIndicatorProps,
  CalendarGridProps,
  CalendarHeaderProps,
  CalendarHeadingProps,
  CalendarNextButtonProps,
  CalendarPreviousButtonProps,
  CalendarProps,
  CalendarYearPickerGridProps,
  CalendarYearPickerTriggerProps,
} from './calendar.types.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { replaceDay } from '../shared/calendar-state.js';
import type { DateValue } from '../shared/calendar-types.js';
import {
  CalendarCellIndicatorPart,
  CalendarCellPart,
  CalendarFrame,
  CalendarGridPart,
  CalendarHeaderPart,
  CalendarHeadingPart,
  CalendarNavPart,
  CalendarYearGridPart,
  CalendarYearTriggerPart,
} from '../shared/calendar.native.js';
import { DatePickerStateContext } from '../shared/picker-context.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './calendar.types.js';
export type CalendarRootRef = RNViewRef;
export type CalendarHeaderRef = RNViewRef;
export type CalendarHeadingRef = RNTextRef;
export type CalendarPreviousButtonRef = RNViewRef;
export type CalendarNextButtonRef = RNViewRef;
export type CalendarGridRef = RNViewRef;
export type CalendarCellRef = RNViewRef;
export type CalendarYearPickerTriggerRef = RNViewRef;

const CalendarRoot = forwardRef<CalendarRootRef, CalendarProps>(function Calendar(
  {
    children,
    value,
    defaultValue = null,
    onValueChange,
    isDateUnavailable,
    minValue,
    maxValue,
    isDisabled,
    isReadOnly,
    isInvalid,
    webProps: _webProps,
    ...props
  },
  ref
) {
  const picker = useContext(DatePickerStateContext);
  const [selected, setSelected] = useControllableValue<DateValue | null>(
    value === undefined ? picker?.value : value,
    defaultValue,
    (next) => {
      onValueChange?.(next);
      if (next) picker?.onValueChange(next);
    }
  );
  const selectedDay = selected && toCalendarDate(selected);
  const unavailable = isDateUnavailable ?? picker?.isDateUnavailable;
  const minimum = minValue ?? picker?.minValue;
  const maximum = maxValue ?? picker?.maxValue;
  return (
    <CalendarFrame
      {...props}
      forwardedRef={ref}
      minValue={minimum}
      maxValue={maximum}
      isDisabled={isDisabled ?? picker?.isDisabled}
      isReadOnly={isReadOnly ?? picker?.isReadOnly}
      isInvalid={isInvalid ?? picker?.isInvalid}
      isRange={false}
      selectedDate={selected}
      position={(date) => {
        const isSelected = selectedDay !== null && isSameDay(date, selectedDay);
        return {
          isSelected,
          isStart: isSelected,
          isEnd: isSelected,
          isBandStart: false,
          isBandEnd: false,
        };
      }}
      isUnavailable={(date) => unavailable?.(date, null) ?? false}
      onSelect={(date) => setSelected(replaceDay(selected, date))}>
      {children ?? (
        <>
          <CalendarHeader>
            <CalendarYearPickerTrigger />
            <CalendarPreviousButton />
            <CalendarNextButton />
          </CalendarHeader>
          <CalendarGrid />
          <CalendarYearPickerGrid />
        </>
      )}
    </CalendarFrame>
  );
});

const CalendarHeader = forwardRef<CalendarHeaderRef, CalendarHeaderProps>(function CalendarHeader(
  { webProps: _webProps, ...props },
  ref
) {
  return <CalendarHeaderPart {...props} forwardedRef={ref} />;
});

const CalendarHeading = forwardRef<CalendarHeadingRef, CalendarHeadingProps>(
  function CalendarHeading({ webProps: _webProps, ...props }, ref) {
    return <CalendarHeadingPart {...props} forwardedRef={ref} />;
  }
);

const CalendarPreviousButton = forwardRef<CalendarPreviousButtonRef, CalendarPreviousButtonProps>(
  function CalendarPreviousButton({ webProps: _webProps, ...props }, ref) {
    return <CalendarNavPart {...props} forwardedRef={ref} direction={-1} />;
  }
);

const CalendarNextButton = forwardRef<CalendarNextButtonRef, CalendarNextButtonProps>(
  function CalendarNextButton({ webProps: _webProps, ...props }, ref) {
    return <CalendarNavPart {...props} forwardedRef={ref} direction={1} />;
  }
);

const CalendarCell = forwardRef<CalendarCellRef, CalendarCellProps>(function CalendarCell(
  { webProps: _webProps, ...props },
  ref
) {
  return <CalendarCellPart {...props} forwardedRef={ref} />;
});

const CalendarYearPickerTrigger = forwardRef<
  CalendarYearPickerTriggerRef,
  CalendarYearPickerTriggerProps
>(function CalendarYearPickerTrigger({ webProps: _webProps, ...props }, ref) {
  return <CalendarYearTriggerPart {...props} forwardedRef={ref} />;
});

const CalendarGrid = forwardRef<CalendarGridRef, CalendarGridProps>(function CalendarGrid(
  { webProps: _webProps, children, ...props },
  ref
) {
  return (
    <CalendarGridPart {...props} forwardedRef={ref}>
      {children ?? ((date) => <CalendarCell date={date} />)}
    </CalendarGridPart>
  );
});

function CalendarCellIndicator({ webProps: _webProps, ...props }: CalendarCellIndicatorProps) {
  return <CalendarCellIndicatorPart {...props} />;
}

function CalendarYearPickerGrid({ webProps: _webProps, ...props }: CalendarYearPickerGridProps) {
  return <CalendarYearGridPart {...props} />;
}

export const Calendar = Object.assign(CalendarRoot, {
  Root: CalendarRoot,
  Header: CalendarHeader,
  Heading: CalendarHeading,
  PreviousButton: CalendarPreviousButton,
  NextButton: CalendarNextButton,
  Grid: CalendarGrid,
  Cell: CalendarCell,
  CellIndicator: CalendarCellIndicator,
  YearPickerTrigger: CalendarYearPickerTrigger,
  YearPickerGrid: CalendarYearPickerGrid,
});

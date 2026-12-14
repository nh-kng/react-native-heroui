import { toCalendarDate } from '@internationalized/date';
import { forwardRef, useContext, type ComponentRef } from 'react';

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
import * as W from '../../primitives/web/components/calendar/index.js';
import type { DateValue } from '../shared/calendar-state.js';
import { PickerLimitsContext } from '../shared/picker-limits-context.js';

export type * from './calendar.types.js';

export type CalendarRootRef = HTMLDivElement;
const CalendarRoot = forwardRef<CalendarRootRef, CalendarProps>(function Calendar(
  {
    children,
    className,
    value,
    defaultValue,
    onValueChange,
    minValue,
    maxValue,
    isDateUnavailable,
    isDisabled,
    isReadOnly,
    isInvalid,
    focusedValue,
    defaultFocusedValue,
    onFocusedChange,
    visibleMonths = 1,
    firstDayOfWeek,
    isYearPickerOpen,
    defaultYearPickerOpen,
    onYearPickerOpenChange,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  // The primitive has default limits that would hide the ones set on a surrounding picker.
  const limits = useContext(PickerLimitsContext);
  return (
    <W.Calendar<DateValue, 'single'>
      {...webProps}
      className={className}
      aria-label={accessibilityLabel}
      value={value}
      defaultValue={defaultValue}
      onChange={onValueChange}
      minValue={minValue ?? limits?.minValue}
      maxValue={maxValue ?? limits?.maxValue}
      isDateUnavailable={isDateUnavailable && ((date) => isDateUnavailable(toCalendarDate(date)))}

      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isInvalid={isInvalid}
      focusedValue={focusedValue}
      defaultFocusedValue={defaultFocusedValue}
      onFocusChange={onFocusedChange}
      visibleDuration={{ months: visibleMonths }}
      firstDayOfWeek={firstDayOfWeek}
      isYearPickerOpen={isYearPickerOpen}
      defaultYearPickerOpen={defaultYearPickerOpen}
      onYearPickerOpenChange={onYearPickerOpenChange}>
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
    </W.Calendar>
  );
});

export type CalendarHeaderRef = HTMLDivElement;
const CalendarHeader = forwardRef<CalendarHeaderRef, CalendarHeaderProps>(function CalendarHeader(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Calendar.Header {...webProps} ref={ref} className={className}>
      {children}
    </W.Calendar.Header>
  );
});

export type CalendarHeadingRef = ComponentRef<typeof W.Calendar.Heading>;
const CalendarHeading = forwardRef<CalendarHeadingRef, CalendarHeadingProps>(
  function CalendarHeading({ className, webProps, nativeProps: _nativeProps }, ref) {
    return <W.Calendar.Heading {...webProps} ref={ref} className={className} />;
  }
);

export type CalendarPreviousButtonRef = ComponentRef<typeof W.Calendar.NavButton>;
const CalendarPreviousButton = forwardRef<CalendarPreviousButtonRef, CalendarPreviousButtonProps>(
  function CalendarPreviousButton(
    { children, className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.Calendar.NavButton {...webProps} ref={ref} slot="previous" className={className}>
        {children}
      </W.Calendar.NavButton>
    );
  }
);

export type CalendarNextButtonRef = ComponentRef<typeof W.Calendar.NavButton>;
const CalendarNextButton = forwardRef<CalendarNextButtonRef, CalendarNextButtonProps>(
  function CalendarNextButton({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.Calendar.NavButton {...webProps} ref={ref} slot="next" className={className}>
        {children}
      </W.Calendar.NavButton>
    );
  }
);

export type CalendarGridRef = ComponentRef<typeof W.Calendar.Grid>;
const CalendarGrid = forwardRef<CalendarGridRef, CalendarGridProps>(function CalendarGrid(
  {
    children = (date) => <CalendarCell date={date} />,
    className,
    monthOffset = 0,
    weekdayStyle,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Calendar.Grid
      {...webProps}
      ref={ref}
      className={className}
      offset={{ months: monthOffset }}
      weekdayStyle={weekdayStyle}>
      <W.Calendar.GridHeader>
        {(day) => <W.Calendar.HeaderCell>{day}</W.Calendar.HeaderCell>}
      </W.Calendar.GridHeader>
      <W.Calendar.GridBody>{children}</W.Calendar.GridBody>
    </W.Calendar.Grid>
  );
});

export type CalendarCellRef = ComponentRef<typeof W.Calendar.Cell>;
const CalendarCell = forwardRef<CalendarCellRef, CalendarCellProps>(function CalendarCell(
  { date, children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Calendar.Cell {...webProps} ref={ref} date={date} className={className}>
      {children}
    </W.Calendar.Cell>
  );
});

function CalendarCellIndicator({
  className,
  webProps,
  nativeProps: _nativeProps,
}: CalendarCellIndicatorProps) {
  return <W.Calendar.CellIndicator {...webProps} className={className} />;
}

export type CalendarYearPickerTriggerRef = ComponentRef<typeof W.Calendar.YearPickerTrigger>;
const CalendarYearPickerTrigger = forwardRef<
  CalendarYearPickerTriggerRef,
  CalendarYearPickerTriggerProps
>(function CalendarYearPickerTrigger({ className, webProps, nativeProps: _nativeProps }, ref) {
  return (
    <W.Calendar.YearPickerTrigger {...webProps} ref={ref} className={className}>
      <W.Calendar.YearPickerTriggerHeading />
      <W.Calendar.YearPickerTriggerIndicator />
    </W.Calendar.YearPickerTrigger>
  );
});

function CalendarYearPickerGrid({
  className,
  webProps,
  nativeProps: _nativeProps,
}: CalendarYearPickerGridProps) {
  return (
    <W.Calendar.YearPickerGrid {...webProps} className={className}>
      <W.Calendar.YearPickerGridBody>
        {({ year }) => <W.Calendar.YearPickerCell year={year} />}
      </W.Calendar.YearPickerGridBody>
    </W.Calendar.YearPickerGrid>
  );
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

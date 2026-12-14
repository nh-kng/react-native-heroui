import { toCalendarDate } from '@internationalized/date';
import { forwardRef, useContext, type ComponentRef } from 'react';

import type {
  RangeCalendarCellProps,
  RangeCalendarCellIndicatorProps,
  RangeCalendarGridProps,
  RangeCalendarHeaderProps,
  RangeCalendarHeadingProps,
  RangeCalendarNextButtonProps,
  RangeCalendarPreviousButtonProps,
  RangeCalendarProps,
  RangeCalendarYearPickerGridProps,
  RangeCalendarYearPickerTriggerProps,
} from './range-calendar.types.js';
import * as W from '../../primitives/web/components/range-calendar/index.js';
import { PickerLimitsContext } from '../shared/picker-limits-context.js';

export type * from './range-calendar.types.js';

export type RangeCalendarRootRef = HTMLDivElement;
const RangeCalendarRoot = forwardRef<RangeCalendarRootRef, RangeCalendarProps>(
  function RangeCalendar(
    {
      children,
      className,
      value,
      defaultValue,
      onValueChange,
      minValue,
      maxValue,
      isDateUnavailable,
      allowsNonContiguousRanges,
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
      <W.RangeCalendar
        {...webProps}
        className={className}
        aria-label={accessibilityLabel}
        value={value}
        defaultValue={defaultValue}
        onChange={onValueChange}
        minValue={minValue ?? limits?.minValue}
        maxValue={maxValue ?? limits?.maxValue}
        isDateUnavailable={
          isDateUnavailable && ((date, anchor) => isDateUnavailable(toCalendarDate(date), anchor))
        }
        allowsNonContiguousRanges={allowsNonContiguousRanges}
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
            <RangeCalendarHeader>
              <RangeCalendarYearPickerTrigger />
              <RangeCalendarPreviousButton />
              <RangeCalendarNextButton />
            </RangeCalendarHeader>
            <RangeCalendarGrid />
            <RangeCalendarYearPickerGrid />
          </>
        )}
      </W.RangeCalendar>
    );
  }
);

export type RangeCalendarHeaderRef = HTMLDivElement;
const RangeCalendarHeader = forwardRef<RangeCalendarHeaderRef, RangeCalendarHeaderProps>(
  function RangeCalendarHeader({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.RangeCalendar.Header {...webProps} ref={ref} className={className}>
        {children}
      </W.RangeCalendar.Header>
    );
  }
);

export type RangeCalendarHeadingRef = ComponentRef<typeof W.RangeCalendar.Heading>;
const RangeCalendarHeading = forwardRef<RangeCalendarHeadingRef, RangeCalendarHeadingProps>(
  function RangeCalendarHeading({ className, webProps, nativeProps: _nativeProps }, ref) {
    return <W.RangeCalendar.Heading {...webProps} ref={ref} className={className} />;
  }
);

export type RangeCalendarPreviousButtonRef = ComponentRef<typeof W.RangeCalendar.NavButton>;
const RangeCalendarPreviousButton = forwardRef<
  RangeCalendarPreviousButtonRef,
  RangeCalendarPreviousButtonProps
>(function RangeCalendarPreviousButton(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.RangeCalendar.NavButton {...webProps} ref={ref} slot="previous" className={className}>
      {children}
    </W.RangeCalendar.NavButton>
  );
});

export type RangeCalendarNextButtonRef = ComponentRef<typeof W.RangeCalendar.NavButton>;
const RangeCalendarNextButton = forwardRef<
  RangeCalendarNextButtonRef,
  RangeCalendarNextButtonProps
>(function RangeCalendarNextButton(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.RangeCalendar.NavButton {...webProps} ref={ref} slot="next" className={className}>
      {children}
    </W.RangeCalendar.NavButton>
  );
});

export type RangeCalendarGridRef = ComponentRef<typeof W.RangeCalendar.Grid>;
const RangeCalendarGrid = forwardRef<RangeCalendarGridRef, RangeCalendarGridProps>(
  function RangeCalendarGrid(
    {
      children = (date) => <RangeCalendarCell date={date} />,
      className,
      monthOffset = 0,
      weekdayStyle,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <W.RangeCalendar.Grid
        {...webProps}
        ref={ref}
        className={className}
        offset={{ months: monthOffset }}
        weekdayStyle={weekdayStyle}>
        <W.RangeCalendar.GridHeader>
          {(day) => <W.RangeCalendar.HeaderCell>{day}</W.RangeCalendar.HeaderCell>}
        </W.RangeCalendar.GridHeader>
        <W.RangeCalendar.GridBody>{children}</W.RangeCalendar.GridBody>
      </W.RangeCalendar.Grid>
    );
  }
);

export type RangeCalendarCellRef = ComponentRef<typeof W.RangeCalendar.Cell>;
const RangeCalendarCell = forwardRef<RangeCalendarCellRef, RangeCalendarCellProps>(
  function RangeCalendarCell(
    { date, children, className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.RangeCalendar.Cell {...webProps} ref={ref} date={date} className={className}>
        {children}
      </W.RangeCalendar.Cell>
    );
  }
);

function RangeCalendarCellIndicator({
  className,
  webProps,
  nativeProps: _nativeProps,
}: RangeCalendarCellIndicatorProps) {
  return <W.RangeCalendar.CellIndicator {...webProps} className={className} />;
}

export type RangeCalendarYearPickerTriggerRef = ComponentRef<
  typeof W.RangeCalendar.YearPickerTrigger
>;
const RangeCalendarYearPickerTrigger = forwardRef<
  RangeCalendarYearPickerTriggerRef,
  RangeCalendarYearPickerTriggerProps
>(function RangeCalendarYearPickerTrigger({ className, webProps, nativeProps: _nativeProps }, ref) {
  return (
    <W.RangeCalendar.YearPickerTrigger {...webProps} ref={ref} className={className}>
      <W.RangeCalendar.YearPickerTriggerHeading />
      <W.RangeCalendar.YearPickerTriggerIndicator />
    </W.RangeCalendar.YearPickerTrigger>
  );
});

function RangeCalendarYearPickerGrid({
  className,
  webProps,
  nativeProps: _nativeProps,
}: RangeCalendarYearPickerGridProps) {
  return (
    <W.RangeCalendar.YearPickerGrid {...webProps} className={className}>
      <W.RangeCalendar.YearPickerGridBody>
        {({ year }) => <W.RangeCalendar.YearPickerCell year={year} />}
      </W.RangeCalendar.YearPickerGridBody>
    </W.RangeCalendar.YearPickerGrid>
  );
}

export const RangeCalendar = Object.assign(RangeCalendarRoot, {
  Root: RangeCalendarRoot,
  Header: RangeCalendarHeader,
  Heading: RangeCalendarHeading,
  PreviousButton: RangeCalendarPreviousButton,
  NextButton: RangeCalendarNextButton,
  Grid: RangeCalendarGrid,
  Cell: RangeCalendarCell,
  CellIndicator: RangeCalendarCellIndicator,
  YearPickerTrigger: RangeCalendarYearPickerTrigger,
  YearPickerGrid: RangeCalendarYearPickerGrid,
});

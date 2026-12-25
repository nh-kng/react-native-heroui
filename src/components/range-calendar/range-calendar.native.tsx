import { toCalendarDate, type CalendarDate } from '@internationalized/date';
import { forwardRef, useContext, useMemo, useState } from 'react';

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
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import {
  createContiguousRangeValidator,
  isOutOfRange,
  orderRange,
  rangePosition,
  rangeValueKey,
  replaceDay,
} from '../shared/calendar-state.js';
import type { DateRange } from '../shared/calendar-types.js';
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
import { RangePickerStateContext } from '../shared/picker-context.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './range-calendar.types.js';
export type RangeCalendarRootRef = RNViewRef;
export type RangeCalendarHeaderRef = RNViewRef;
export type RangeCalendarHeadingRef = RNTextRef;
export type RangeCalendarPreviousButtonRef = RNViewRef;
export type RangeCalendarNextButtonRef = RNViewRef;
export type RangeCalendarGridRef = RNViewRef;
export type RangeCalendarCellRef = RNViewRef;
export type RangeCalendarYearPickerTriggerRef = RNViewRef;

const RangeCalendarRoot = forwardRef<RangeCalendarRootRef, RangeCalendarProps>(
  function RangeCalendar(
    {
      children,
      value,
      defaultValue = null,
      onValueChange,
      isDateUnavailable,
      minValue,
      maxValue,
      allowsNonContiguousRanges,
      isDisabled,
      isReadOnly,
      isInvalid,
      webProps: _webProps,
      ...props
    },
    ref
  ) {
    const picker = useContext(RangePickerStateContext);
    const [selected, setSelected] = useControllableValue<DateRange | null>(
      value === undefined ? picker?.value : value,
      defaultValue,
      (next) => {
        if (!next) return;
        onValueChange?.(next);
        picker?.onValueChange(next);
      }
    );
    // The first press starts a range and the second one completes it.
    const key = rangeValueKey(selected);
    const [draft, setDraft] = useState<{ key: string; anchor: CalendarDate | null }>({
      key,
      anchor: null,
    });
    const unavailable = isDateUnavailable ?? picker?.isDateUnavailable;
    const minimum = minValue ?? picker?.minValue;
    const maximum = maxValue ?? picker?.maxValue;
    const anchor =
      draft.key === key && draft.anchor && !isOutOfRange(draft.anchor, minimum, maximum)
        ? draft.anchor
        : null;
    if (draft.key !== key || (draft.anchor && !anchor)) {
      setDraft({ key, anchor: null });
    }
    const isContiguous = !(allowsNonContiguousRanges ?? picker?.allowsNonContiguousRanges);
    const isContiguousRange = useMemo(
      () =>
        anchor && unavailable && isContiguous
          ? createContiguousRangeValidator(anchor, (date) => unavailable(date, anchor))
          : null,
      [anchor, unavailable, isContiguous]
    );
    const range = anchor
      ? { start: anchor, end: anchor }
      : selected && { start: toCalendarDate(selected.start), end: toCalendarDate(selected.end) };
    return (
      <CalendarFrame
        {...props}
        forwardedRef={ref}
        minValue={minimum}
        maxValue={maximum}
        isDisabled={isDisabled ?? picker?.isDisabled}
        isReadOnly={isReadOnly ?? picker?.isReadOnly}
        isInvalid={isInvalid ?? picker?.isInvalid}
        isRange
        selectedDate={selected?.start ?? null}
        position={(date, weekday) => rangePosition(date, weekday, range)}
        isUnavailable={(date) =>
          (unavailable?.(date, anchor) ?? false) ||
          (isContiguousRange !== null && !isContiguousRange(date))
        }
        onSelect={(date) => {
          if (!anchor) {
            setDraft({ key, anchor: date });
            return;
          }
          const next = orderRange(anchor, date);
          setDraft({ key, anchor: null });
          setSelected({
            start: replaceDay(selected?.start ?? null, next.start),
            end: replaceDay(selected?.end ?? null, next.end),
          });
        }}>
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
      </CalendarFrame>
    );
  }
);

const RangeCalendarHeader = forwardRef<RangeCalendarHeaderRef, RangeCalendarHeaderProps>(
  function RangeCalendarHeader({ webProps: _webProps, ...props }, ref) {
    return <CalendarHeaderPart {...props} forwardedRef={ref} />;
  }
);

const RangeCalendarHeading = forwardRef<RangeCalendarHeadingRef, RangeCalendarHeadingProps>(
  function RangeCalendarHeading({ webProps: _webProps, ...props }, ref) {
    return <CalendarHeadingPart {...props} forwardedRef={ref} />;
  }
);

const RangeCalendarPreviousButton = forwardRef<
  RangeCalendarPreviousButtonRef,
  RangeCalendarPreviousButtonProps
>(function RangeCalendarPreviousButton({ webProps: _webProps, ...props }, ref) {
  return <CalendarNavPart {...props} forwardedRef={ref} direction={-1} />;
});

const RangeCalendarNextButton = forwardRef<
  RangeCalendarNextButtonRef,
  RangeCalendarNextButtonProps
>(function RangeCalendarNextButton({ webProps: _webProps, ...props }, ref) {
  return <CalendarNavPart {...props} forwardedRef={ref} direction={1} />;
});

const RangeCalendarCell = forwardRef<RangeCalendarCellRef, RangeCalendarCellProps>(
  function RangeCalendarCell({ webProps: _webProps, ...props }, ref) {
    return <CalendarCellPart {...props} forwardedRef={ref} />;
  }
);

const RangeCalendarYearPickerTrigger = forwardRef<
  RangeCalendarYearPickerTriggerRef,
  RangeCalendarYearPickerTriggerProps
>(function RangeCalendarYearPickerTrigger({ webProps: _webProps, ...props }, ref) {
  return <CalendarYearTriggerPart {...props} forwardedRef={ref} />;
});

const RangeCalendarGrid = forwardRef<RangeCalendarGridRef, RangeCalendarGridProps>(
  function RangeCalendarGrid({ webProps: _webProps, children, ...props }, ref) {
    return (
      <CalendarGridPart {...props} forwardedRef={ref}>
        {children ?? ((date) => <RangeCalendarCell date={date} />)}
      </CalendarGridPart>
    );
  }
);

function RangeCalendarCellIndicator({
  webProps: _webProps,
  ...props
}: RangeCalendarCellIndicatorProps) {
  return <CalendarCellIndicatorPart {...props} />;
}

function RangeCalendarYearPickerGrid({
  webProps: _webProps,
  ...props
}: RangeCalendarYearPickerGridProps) {
  return <CalendarYearGridPart {...props} />;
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

/*
 * Derived from heroui-react/packages/react/src/components/calendar/calendar-day-view-grid-body.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {CalendarDate, DateValue} from "@internationalized/date";
import type {ReactElement} from "react";

import React from "react";
import {useLocale} from "react-aria-components/I18nProvider";

import {getDayViewGridRows} from "../../utils/calendar.js";
import {dom} from "../../utils/dom.js";

interface CalendarDayViewGridBodyProps {
  children: (date: CalendarDate) => ReactElement;
  className?: string;
  "data-slot"?: string;
  firstDayOfWeek?: "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";
  visibleRange: {end: DateValue; start: DateValue};
}

export function CalendarDayViewGridBody({
  children,
  className,
  "data-slot": dataSlot = "calendar-grid-body",
  firstDayOfWeek,
  visibleRange,
}: CalendarDayViewGridBodyProps) {
  const {locale} = useLocale();
  const rows = React.useMemo(
    () => getDayViewGridRows(visibleRange.start, visibleRange.end, locale, firstDayOfWeek),
    [firstDayOfWeek, locale, visibleRange.end, visibleRange.start],
  );

  return (
    <dom.tbody className={className} data-slot={dataSlot}>
      {rows.map((row, weekIndex) => (
        <tr key={weekIndex}>
          {row.map((date, dayIndex) =>
            date ? (
              React.cloneElement(children(date as CalendarDate), {key: dayIndex})
            ) : (
              <td key={dayIndex} />
            ),
          )}
        </tr>
      ))}
    </dom.tbody>
  );
}

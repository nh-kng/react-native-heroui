/** Source for previews in range-calendar.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const rangeCalendarCode: Partial<Record<string, string>> = {
  'range-calendar-basic': `import { RangeCalendar } from '@nh-kng/react-native-heroui';

export function RangeCalendarBasic() {
  return (
    <RangeCalendar accessibilityLabel="Trip dates">
      <RangeCalendar.Header>
        <RangeCalendar.Heading />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
    </RangeCalendar>
  );
}`,
  'range-calendar-disabled': `import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarDisabled() {
  return (
    <View className="items-center gap-4">
      <RangeCalendar isDisabled accessibilityLabel="Trip dates">
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">Range calendar is disabled</Description>
    </View>
  );
}`,
  'range-calendar-year-picker': `import { RangeCalendar } from '@nh-kng/react-native-heroui';

export function RangeCalendarYearPicker() {
  return (
    <RangeCalendar accessibilityLabel="Trip dates">
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}`,
  'range-calendar-default-value': `import { parseDate } from '@internationalized/date';
import { RangeCalendar } from '@nh-kng/react-native-heroui';

export function RangeCalendarDefaultValue() {
  return (
    <RangeCalendar
      accessibilityLabel="Trip dates"
      defaultValue={{ end: parseDate('2025-02-12'), start: parseDate('2025-02-03') }}
      firstDayOfWeek="mon">
      <RangeCalendar.Header>
        <RangeCalendar.Heading />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
    </RangeCalendar>
  );
}`,
  'range-calendar-controlled': `import {
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfWeek,
  today,
  type CalendarDate,
} from '@internationalized/date';
import {
  Button,
  ButtonGroup,
  Description,
  RangeCalendar,
  type DateRange,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const rangeLocale = Intl.DateTimeFormat().resolvedOptions().locale;

export function RangeCalendarControlled() {
  const [value, setValue] = useState<DateRange | null>(null);
  const [focusedDate, setFocusedDate] = useState<CalendarDate>(parseDate('2025-12-25'));
  return (
    <View className="items-center gap-4">
      <ButtonGroup size="sm" variant="tertiary">
        <Button onPress={() => setFocusedDate(today(getLocalTimeZone()))}>This week</Button>
        <Button
          onPress={() =>
            setFocusedDate(startOfWeek(today(getLocalTimeZone()).add({ weeks: 1 }), rangeLocale))
          }>
          Next week
        </Button>
        <Button
          onPress={() =>
            setFocusedDate(startOfMonth(today(getLocalTimeZone()).add({ months: 1 })))
          }>
          Next month
        </Button>
      </ButtonGroup>
      <RangeCalendar
        accessibilityLabel="Trip dates"
        firstDayOfWeek="mon"
        focusedValue={focusedDate}
        value={value}
        onValueChange={setValue}
        onFocusedChange={setFocusedDate}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">
        {\`Selected range: \${value ? \`\${value.start.toString()} -> \${value.end.toString()}\` : '(none)'}\`}
      </Description>
      <View className="flex-row gap-2">
        <Button
          size="sm"
          variant="secondary"
          onPress={() => {
            const start = today(getLocalTimeZone());
            setValue({ end: start.add({ days: 6 }), start });
            setFocusedDate(start);
          }}>
          Set 1 week
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onPress={() => {
            const start = parseDate('2025-12-20');
            setValue({ end: parseDate('2025-12-31'), start });
            setFocusedDate(start);
          }}>
          Set Holidays
        </Button>
        <Button size="sm" variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}`,
  'range-calendar-min-max-dates': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarMinMaxDates() {
  const now = today(getLocalTimeZone());
  const maxDate = now.add({ months: 3 });
  return (
    <View className="items-center gap-4">
      <RangeCalendar accessibilityLabel="Trip dates" maxValue={maxDate} minValue={now}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">
        {\`Select dates between today and \${maxDate.toString()}\`}
      </Description>
    </View>
  );
}`,
  'range-calendar-unavailable-dates': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarUnavailableDates() {
  const now = today(getLocalTimeZone());
  const blockedRanges = [
    [now.add({ days: 2 }), now.add({ days: 5 })],
    [now.add({ days: 12 }), now.add({ days: 13 })],
  ] as const;
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        accessibilityLabel="Trip dates"
        defaultValue={{ end: now.add({ days: 9 }), start: now.add({ days: 6 }) }}
        firstDayOfWeek="mon"
        isDateUnavailable={(date) =>
          blockedRanges.some(([start, end]) => date.compare(start) >= 0 && date.compare(end) <= 0)
        }>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">Some days are unavailable</Description>
    </View>
  );
}`,
  'range-calendar-anchor-unavailable-dates': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarAnchorUnavailableDates() {
  const now = today(getLocalTimeZone());
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        accessibilityLabel="Trip dates"
        minValue={now}
        isDateUnavailable={(date, anchorDate) =>
          anchorDate != null && Math.abs(date.compare(anchorDate)) > 7
        }>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">
        After selecting a start date, only dates within 7 days are available
      </Description>
    </View>
  );
}`,
  'range-calendar-weeks-in-month': `import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarWeeksInMonth() {
  return (
    <View className="items-center gap-4">
      <RangeCalendar accessibilityLabel="Trip dates" webProps={{ weeksInMonth: 6 }}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">
        Always shows 6 weeks per month to avoid layout shift when navigating
      </Description>
    </View>
  );
}`,
  'range-calendar-allows-non-contiguous-ranges': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarAllowsNonContiguousRanges() {
  const now = today(getLocalTimeZone());
  const blockedRanges = [
    [now.add({ days: 2 }), now.add({ days: 5 })],
    [now.add({ days: 12 }), now.add({ days: 13 })],
  ] as const;
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        allowsNonContiguousRanges
        accessibilityLabel="Trip dates"
        defaultValue={{ end: now.add({ days: 9 }), start: now.add({ days: 1 }) }}
        firstDayOfWeek="mon"
        isDateUnavailable={(date) =>
          blockedRanges.some(([start, end]) => date.compare(start) >= 0 && date.compare(end) <= 0)
        }>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">
        Non-contiguous ranges are allowed across unavailable dates
      </Description>
    </View>
  );
}`,
  'range-calendar-read-only': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarReadOnly() {
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        isReadOnly
        accessibilityLabel="Trip dates"
        defaultValue={{
          end: today(getLocalTimeZone()).add({ days: 4 }),
          start: today(getLocalTimeZone()),
        }}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">Range calendar is read-only</Description>
    </View>
  );
}`,
  'range-calendar-invalid': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Description, RangeCalendar, type DateRange } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function RangeCalendarInvalid() {
  const now = today(getLocalTimeZone());
  const [value, setValue] = useState<DateRange>({
    end: now.add({ days: 14 }),
    start: now.add({ days: 6 }),
  });
  const isInvalid = value.end.compare(value.start) > 7;
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        accessibilityLabel="Trip dates"
        firstDayOfWeek="mon"
        isInvalid={isInvalid}
        value={value}
        onValueChange={setValue}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      {isInvalid ? (
        <Text className="text-sm text-danger">Maximum stay duration is 1 week</Text>
      ) : (
        <Description className="text-center">Select a stay of up to 7 days</Description>
      )}
    </View>
  );
}`,
  'range-calendar-focused-value': `import { parseDate, type CalendarDate } from '@internationalized/date';
import { Button, Description, RangeCalendar } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function RangeCalendarFocusedValue() {
  const [focusedDate, setFocusedDate] = useState<CalendarDate>(parseDate('2025-06-15'));
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        accessibilityLabel="Trip dates"
        firstDayOfWeek="mon"
        focusedValue={focusedDate}
        onFocusedChange={setFocusedDate}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      </RangeCalendar>
      <Description className="text-center">{\`Focused: \${focusedDate.toString()}\`}</Description>
      <View className="flex-row flex-wrap justify-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onPress={() => setFocusedDate(parseDate('2025-01-01'))}>
          Go to Jan
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onPress={() => setFocusedDate(parseDate('2025-06-15'))}>
          Go to Jun
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onPress={() => setFocusedDate(parseDate('2025-12-25'))}>
          Go to Christmas
        </Button>
      </View>
    </View>
  );
}`,
  'range-calendar-with-indicators': `import { getLocalTimeZone, isToday } from '@internationalized/date';
import { RangeCalendar } from '@nh-kng/react-native-heroui';

const rangeEventDays = [3, 7, 12, 15, 21, 28];

export function RangeCalendarWithIndicators() {
  return (
    <RangeCalendar accessibilityLabel="Trip dates">
      <RangeCalendar.Header>
        <RangeCalendar.Heading />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>
        {(date) => (
          <RangeCalendar.Cell date={date}>
            {date.day}
            {(isToday(date, getLocalTimeZone()) || rangeEventDays.includes(date.day)) && (
              <RangeCalendar.CellIndicator />
            )}
          </RangeCalendar.Cell>
        )}
      </RangeCalendar.Grid>
    </RangeCalendar>
  );
}`,
  'range-calendar-booking-calendar': `import { getLocalTimeZone, isWeekend, today } from '@internationalized/date';
import { Button, RangeCalendar, type DateRange } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const bookingRangeLocale = Intl.DateTimeFormat().resolvedOptions().locale;

const blockedDays = [5, 6, 12, 13, 14, 20];

export function RangeCalendarBookingCalendar() {
  const [selectedRange, setSelectedRange] = useState<DateRange | null>(null);
  return (
    <View className="items-center gap-4">
      <RangeCalendar
        accessibilityLabel="Booking range"
        isDateUnavailable={(date) =>
          isWeekend(date, bookingRangeLocale) || blockedDays.includes(date.day)
        }
        minValue={today(getLocalTimeZone())}
        value={selectedRange}
        onValueChange={setSelectedRange}>
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
          <RangeCalendar.PreviousButton />
          <RangeCalendar.NextButton />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>
          {(date) => (
            <RangeCalendar.Cell date={date}>
              {date.day}
              {!isWeekend(date, bookingRangeLocale) && blockedDays.includes(date.day) && (
                <RangeCalendar.CellIndicator />
              )}
            </RangeCalendar.Cell>
          )}
        </RangeCalendar.Grid>
      </RangeCalendar>
      <View className="items-center gap-2">
        <View className="flex-row items-center justify-center gap-4">
          <View className="flex-row items-center gap-1">
            <View className="size-2 rounded-full bg-muted" />
            <Text className="text-xs text-muted">Blocked dates</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <View className="size-2 rounded-full bg-default" />
            <Text className="text-xs text-muted">Weekend/Unavailable</Text>
          </View>
        </View>
        {selectedRange ? (
          <Button size="sm" variant="primary">
            {\`Book \${selectedRange.start.toString()} -> \${selectedRange.end.toString()}\`}
          </Button>
        ) : null}
      </View>
    </View>
  );
}`,
  'range-calendar-multiple-months': `import { RangeCalendar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function RangeCalendarMultipleMonths() {
  return (
    <RangeCalendar accessibilityLabel="Trip dates" visibleMonths={2} className="w-full max-w-none">
      <RangeCalendar.Header>
        <RangeCalendar.PreviousButton />
        <RangeCalendar.Heading className="text-center" />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <View className="mx-auto flex-row flex-wrap justify-center gap-8">
        <View className="w-64">
          <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
        </View>
        <View className="w-64">
          <RangeCalendar.Grid monthOffset={1}>
            {(date) => <RangeCalendar.Cell date={date} />}
          </RangeCalendar.Grid>
        </View>
      </View>
    </RangeCalendar>
  );
}`,
  'range-calendar-custom-styles': `import { parseDate } from '@internationalized/date';
import { RangeCalendar } from '@nh-kng/react-native-heroui';

export function RangeCalendarCustomStyles() {
  return (
    <RangeCalendar
      accessibilityLabel="Hotel stay"
      className="w-63 rounded-xl border border-border/80 bg-surface p-3 shadow-sm"
      defaultValue={{ end: parseDate('2025-02-14'), start: parseDate('2025-02-08') }}
      firstDayOfWeek="mon">
      <RangeCalendar.Header className="px-0.5 pb-4">
        <RangeCalendar.Heading className="text-sm font-medium text-foreground" />
        <RangeCalendar.PreviousButton className="rounded-md hover:bg-success-soft active:scale-95" />
        <RangeCalendar.NextButton className="rounded-md hover:bg-success-soft active:scale-95" />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>
        {(date) => <RangeCalendar.Cell date={date} className="rounded-md" />}
      </RangeCalendar.Grid>
    </RangeCalendar>
  );
}`,
};

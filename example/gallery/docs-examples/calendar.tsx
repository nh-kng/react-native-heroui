import {
  getLocalTimeZone,
  isToday,
  isWeekend,
  parseDate,
  startOfMonth,
  startOfWeek,
  today,
  type CalendarDate,
} from '@internationalized/date';
import {
  Button,
  ButtonGroup,
  Calendar,
  Description,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

export function CalendarBasic() {
  return (
    <Calendar accessibilityLabel="Event date">
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PreviousButton />
        <Calendar.NextButton />
      </Calendar.Header>
      <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
    </Calendar>
  );
}

export function CalendarDisabled() {
  return (
    <View className="items-center gap-4">
      <Calendar isDisabled accessibilityLabel="Event date" defaultValue={today(getLocalTimeZone())}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">Calendar is disabled</Description>
    </View>
  );
}

export function CalendarReadOnly() {
  return (
    <View className="items-center gap-4">
      <Calendar isReadOnly accessibilityLabel="Event date" defaultValue={today(getLocalTimeZone())}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">Calendar is read-only</Description>
    </View>
  );
}

export function CalendarDefaultValue() {
  return (
    <Calendar accessibilityLabel="Event date" defaultValue={parseDate('2025-02-14')}>
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PreviousButton />
        <Calendar.NextButton />
      </Calendar.Header>
      <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
    </Calendar>
  );
}

export function CalendarYearPicker() {
  return (
    <Calendar accessibilityLabel="Event date">
      <Calendar.Header>
        <Calendar.YearPickerTrigger />
        <Calendar.PreviousButton />
        <Calendar.NextButton />
      </Calendar.Header>
      <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      <Calendar.YearPickerGrid />
    </Calendar>
  );
}

const deviceLocale = Intl.DateTimeFormat().resolvedOptions().locale;

export function CalendarControlled() {
  const [value, setValue] = useState<DateValue | null>(null);
  const [focusedDate, setFocusedDate] = useState<CalendarDate>(parseDate('2025-12-25'));
  const select = (date: CalendarDate) => {
    setValue(date);
    setFocusedDate(date);
  };
  return (
    <View className="items-center gap-4">
      <ButtonGroup fullWidth size="sm" variant="tertiary">
        <Button onPress={() => select(today(getLocalTimeZone()))}>Today</Button>
        <Button onPress={() => select(startOfWeek(today(getLocalTimeZone()), deviceLocale))}>
          Week
        </Button>
        <Button onPress={() => select(startOfMonth(today(getLocalTimeZone())))}>Month</Button>
      </ButtonGroup>
      <Calendar
        accessibilityLabel="Event date"
        focusedValue={focusedDate}
        value={value}
        onValueChange={setValue}
        onFocusedChange={setFocusedDate}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">
        {`Selected date: ${value ? value.toString() : '(none)'}`}
      </Description>
      <View className="flex-row gap-2">
        <Button size="sm" variant="secondary" onPress={() => select(today(getLocalTimeZone()))}>
          Set Today
        </Button>
        <Button size="sm" variant="secondary" onPress={() => select(parseDate('2025-12-25'))}>
          Set Christmas
        </Button>
        <Button size="sm" variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}

export function CalendarMinMaxDates() {
  const now = today(getLocalTimeZone());
  const maxDate = now.add({ months: 3 });
  return (
    <View className="items-center gap-4">
      <Calendar accessibilityLabel="Appointment date" maxValue={maxDate} minValue={now}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">
        {`Select a date between today and ${maxDate.toString()}`}
      </Description>
    </View>
  );
}

const weekendLocale = Intl.DateTimeFormat().resolvedOptions().locale;

export function CalendarUnavailableDates() {
  return (
    <View className="items-center gap-4">
      <Calendar
        accessibilityLabel="Appointment date"
        isDateUnavailable={(date) => isWeekend(date, weekendLocale)}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">Weekends are unavailable</Description>
    </View>
  );
}

export function CalendarWeeksInMonth() {
  return (
    <View className="items-center gap-4">
      <Calendar accessibilityLabel="Event date" webProps={{ weeksInMonth: 6 }}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">
        Always shows 6 weeks per month to avoid layout shift when navigating
      </Description>
    </View>
  );
}

export function CalendarFocusedValue() {
  const [focusedDate, setFocusedDate] = useState<CalendarDate>(parseDate('2025-06-15'));
  return (
    <View className="items-center gap-4">
      <Calendar
        accessibilityLabel="Event date"
        focusedValue={focusedDate}
        onFocusedChange={setFocusedDate}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
      </Calendar>
      <Description className="text-center">{`Focused: ${focusedDate.toString()}`}</Description>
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
}

const datesWithEvents = [3, 7, 12, 15, 21, 28];

export function CalendarWithIndicators() {
  return (
    <Calendar accessibilityLabel="Event date">
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PreviousButton />
        <Calendar.NextButton />
      </Calendar.Header>
      <Calendar.Grid>
        {(date) => (
          <Calendar.Cell date={date}>
            {date.day}
            {(isToday(date, getLocalTimeZone()) || datesWithEvents.includes(date.day)) && (
              <Calendar.CellIndicator />
            )}
          </Calendar.Cell>
        )}
      </Calendar.Grid>
    </Calendar>
  );
}

export function CalendarCustomIcons() {
  return (
    <Calendar accessibilityLabel="Event date">
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PreviousButton>
          <Text className="text-lg text-foreground">‹</Text>
        </Calendar.PreviousButton>
        <Calendar.NextButton>
          <Text className="text-lg text-foreground">›</Text>
        </Calendar.NextButton>
      </Calendar.Header>
      <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
    </Calendar>
  );
}

export function CalendarMultipleMonths() {
  return (
    <Calendar accessibilityLabel="Trip dates" visibleMonths={2} className="w-full max-w-none">
      <Calendar.Header>
        <Calendar.PreviousButton />
        <Calendar.Heading className="text-center" />
        <Calendar.NextButton />
      </Calendar.Header>
      <View className="mx-auto flex-row flex-wrap justify-center gap-8">
        <View className="w-64">
          <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
        </View>
        <View className="w-64">
          <Calendar.Grid monthOffset={1}>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
        </View>
      </View>
    </Calendar>
  );
}

const bookingLocale = Intl.DateTimeFormat().resolvedOptions().locale;
const bookedDates = [5, 6, 12, 13, 14, 20];

export function CalendarBookingCalendar() {
  const [selectedDate, setSelectedDate] = useState<DateValue | null>(null);
  const isBooked = (date: CalendarDate) =>
    !isWeekend(date, bookingLocale) && bookedDates.includes(date.day);
  return (
    <View className="items-center gap-4">
      <Calendar
        accessibilityLabel="Booking date"
        isDateUnavailable={(date) =>
          isWeekend(date, bookingLocale) || bookedDates.includes(date.day)
        }
        minValue={today(getLocalTimeZone())}
        value={selectedDate}
        onValueChange={setSelectedDate}>
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PreviousButton />
          <Calendar.NextButton />
        </Calendar.Header>
        <Calendar.Grid>
          {(date) => (
            <Calendar.Cell date={date}>
              {date.day}
              {isBooked(date) && <Calendar.CellIndicator />}
            </Calendar.Cell>
          )}
        </Calendar.Grid>
      </Calendar>
      <View className="items-center gap-2">
        <View className="flex-row items-center justify-center gap-4">
          <View className="flex-row items-center gap-1">
            <View className="size-2 rounded-full bg-muted" />
            <Text className="text-xs text-muted">Has bookings</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <View className="size-2 rounded-full bg-default" />
            <Text className="text-xs text-muted">Weekend/Unavailable</Text>
          </View>
        </View>
        {selectedDate ? (
          <Button size="sm" variant="primary">
            {`Book ${selectedDate.toString()}`}
          </Button>
        ) : null}
      </View>
    </View>
  );
}

export function CalendarCustomStyles() {
  return (
    <Calendar
      accessibilityLabel="Custom styled calendar"
      className="w-63 rounded-2xl border border-border/80 bg-surface p-3 shadow-sm">
      <Calendar.Header className="px-0.5 pb-4">
        <Calendar.Heading className="text-sm font-medium text-foreground" />
        <Calendar.PreviousButton className="hover:bg-default active:scale-95" />
        <Calendar.NextButton className="hover:bg-default active:scale-95" />
      </Calendar.Header>
      <Calendar.Grid>
        {(date) => <Calendar.Cell date={date} className="rounded-3xl" />}
      </Calendar.Grid>
    </Calendar>
  );
}

export const calendarDemos = {
  'calendar-basic': CalendarBasic,
  'calendar-disabled': CalendarDisabled,
  'calendar-read-only': CalendarReadOnly,
  'calendar-default-value': CalendarDefaultValue,
  'calendar-year-picker': CalendarYearPicker,
  'calendar-controlled': CalendarControlled,
  'calendar-min-max-dates': CalendarMinMaxDates,
  'calendar-unavailable-dates': CalendarUnavailableDates,
  'calendar-weeks-in-month': CalendarWeeksInMonth,
  'calendar-focused-value': CalendarFocusedValue,
  'calendar-with-indicators': CalendarWithIndicators,
  'calendar-custom-icons': CalendarCustomIcons,
  'calendar-multiple-months': CalendarMultipleMonths,
  'calendar-booking-calendar': CalendarBookingCalendar,
  'calendar-custom-styles': CalendarCustomStyles,
};

/** Source for previews in date-picker.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const datePickerCode: Partial<Record<string, string>> = {
  'date-picker-basic': `import { Calendar, DatePicker, Label } from '@nh-kng/react-native-heroui';

function EventCalendar() {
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

export function DatePickerBasic() {
  return (
    <DatePicker className="w-72" fullWidth>
      <Label>Date</Label>
      <DatePicker.Group>
        <DatePicker.Input />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <DatePicker.Content>
        <EventCalendar />
      </DatePicker.Content>
    </DatePicker>
  );
}`,
  'date-picker-disabled': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Calendar, DatePicker, Description, Label } from '@nh-kng/react-native-heroui';

function EventCalendar() {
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

export function DatePickerDisabled() {
  return (
    <DatePicker isDisabled className="w-72" fullWidth value={today(getLocalTimeZone())}>
      <Label>Date</Label>
      <DatePicker.Group>
        <DatePicker.Input />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <Description>This date picker is disabled.</Description>
      <DatePicker.Content>
        <EventCalendar />
      </DatePicker.Content>
    </DatePicker>
  );
}`,
  'date-picker-controlled': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Button,
  Calendar,
  DatePicker,
  Description,
  Label,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function EventCalendar() {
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

export function DatePickerControlled() {
  const [value, setValue] = useState<DateValue | null>(today(getLocalTimeZone()));
  return (
    <View className="w-72 gap-4">
      <DatePicker fullWidth value={value} onValueChange={setValue}>
        <Label>Date</Label>
        <DatePicker.Group>
          <DatePicker.Input />
          <DatePicker.Trigger />
        </DatePicker.Group>
        <DatePicker.Content>
          <EventCalendar />
        </DatePicker.Content>
      </DatePicker>
      <Description>{\`Current value: \${value ? value.toString() : '(empty)'}\`}</Description>
      <View className="flex-row gap-2">
        <Button variant="tertiary" onPress={() => setValue(today(getLocalTimeZone()))}>
          Set today
        </Button>
        <Button variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}`,
  'date-picker-with-validation': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Calendar,
  DatePicker,
  FieldError,
  Label,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function EventCalendar() {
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

export function DatePickerWithValidation() {
  const [value, setValue] = useState<DateValue | null>(null);
  const currentDate = today(getLocalTimeZone());
  const isInvalid = value != null && value.compare(currentDate) < 0;
  return (
    <DatePicker
      isRequired
      className="w-72"
      fullWidth
      isInvalid={isInvalid}
      minValue={currentDate}
      value={value}
      onValueChange={setValue}>
      <Label>Appointment date</Label>
      <DatePicker.Group>
        <DatePicker.Input />
        <DatePicker.Trigger />
      </DatePicker.Group>
      <FieldError>Date must be today or in the future.</FieldError>
      <DatePicker.Content>
        <EventCalendar />
      </DatePicker.Content>
    </DatePicker>
  );
}`,
  'date-picker-format-options': `import { getLocalTimeZone, parseDate, parseZonedDateTime } from '@internationalized/date';
import {
  Calendar,
  DatePicker,
  Label,
  Select,
  Switch,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function EventCalendar() {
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

type Granularity = 'day' | 'hour' | 'minute' | 'second';

const granularityOptions = [
  { value: 'day', label: 'Day' },
  { value: 'hour', label: 'Hour' },
  { value: 'minute', label: 'Minute' },
  { value: 'second', label: 'Second' },
] as const;

const hourCycleOptions = [
  { value: '12', label: '12-hour' },
  { value: '24', label: '24-hour' },
] as const;

function isGranularity(value: string | undefined): value is Granularity {
  return granularityOptions.some((option) => option.value === value);
}

function OptionSwitch({
  label,
  isSelected,
  onSelectedChange,
}: {
  label: string;
  isSelected: boolean;
  onSelectedChange: (value: boolean) => void;
}) {
  return (
    <View className="flex-row items-center gap-3">
      <Switch
        isSelected={isSelected}
        onSelectedChange={onSelectedChange}
        webProps={{ 'aria-label': label }}
        nativeProps={{ accessibilityLabel: label }}>
        <Switch.Thumb />
      </Switch>
      <Text className="text-sm text-foreground">{label}</Text>
    </View>
  );
}

export function DatePickerFormatOptions() {
  const [granularity, setGranularity] = useState<Granularity>('minute');
  const [hourCycle, setHourCycle] = useState<12 | 24>(12);
  const [hideTimeZone, setHideTimeZone] = useState(false);
  const [shouldForceLeadingZeros, setShouldForceLeadingZeros] = useState(false);
  const defaultValue: DateValue =
    granularity === 'day'
      ? parseDate('2026-02-03')
      : parseZonedDateTime(\`2026-02-03T08:45:00[\${getLocalTimeZone()}]\`);
  return (
    <View className="gap-4">
      <DatePicker
        key={granularity}
        className="min-w-72"
        defaultValue={defaultValue}
        granularity={granularity}
        hourCycle={hourCycle}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        webProps={{ hideTimeZone }}>
        <Label>Date and time</Label>
        <DatePicker.Group>
          <DatePicker.Input />
          <DatePicker.Trigger />
        </DatePicker.Group>
        <DatePicker.Content>
          <EventCalendar />
        </DatePicker.Content>
      </DatePicker>
      <View className="flex-row flex-wrap gap-4">
        <Select
          className="w-[120px] gap-1"
          items={granularityOptions}
          value={granularity}
          onValueChange={(next) => {
            if (isGranularity(next)) setGranularity(next);
          }}
          webProps={{ variant: 'secondary' }}>
          <Label>Granularity</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {granularityOptions.map((option) => (
              <Select.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Select.Content>
        </Select>
        <Select
          className="w-[132px] gap-1"
          items={hourCycleOptions}
          value={String(hourCycle)}
          onValueChange={(next) => setHourCycle(next === '24' ? 24 : 12)}
          webProps={{ variant: 'secondary' }}>
          <Label>Hour cycle</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {hourCycleOptions.map((option) => (
              <Select.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Select.Content>
        </Select>
      </View>
      <View className="min-w-80 gap-2">
        <OptionSwitch
          isSelected={hideTimeZone}
          label="Hide timezone"
          onSelectedChange={setHideTimeZone}
        />
        <OptionSwitch
          isSelected={shouldForceLeadingZeros}
          label="Force leading zeros"
          onSelectedChange={setShouldForceLeadingZeros}
        />
      </View>
    </View>
  );
}`,
  'date-picker-form-example': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Button,
  Calendar,
  DatePicker,
  Description,
  FieldError,
  Form,
  Label,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function EventCalendar() {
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

export function DatePickerFormExample() {
  const [value, setValue] = useState<DateValue | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentDate = today(getLocalTimeZone());
  const isInvalid = value != null && value.compare(currentDate) < 0;
  return (
    <Form
      accessibilityLabel="Appointment"
      className="flex flex-col w-72 gap-3"
      onSubmit={() => {
        if (!value || isInvalid) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setValue(null);
          setIsSubmitting(false);
        }, 1200);
      }}>
      <DatePicker
        isRequired
        fullWidth
        isInvalid={isInvalid}
        minValue={currentDate}
        value={value}
        onValueChange={setValue}>
        <Label>Appointment date</Label>
        <DatePicker.Group>
          <DatePicker.Input />
          <DatePicker.Trigger />
        </DatePicker.Group>
        {isInvalid ? (
          <FieldError>Date must be today or in the future.</FieldError>
        ) : (
          <Description>Choose a valid appointment date.</Description>
        )}
        <DatePicker.Content>
          <EventCalendar />
        </DatePicker.Content>
      </DatePicker>
      <Form.Submit>
        <Button className="w-full" isDisabled={!value || isInvalid} isLoading={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Form.Submit>
    </Form>
  );
}`,
  'date-picker-with-custom-indicator': `import { Calendar, DatePicker, Description, Label } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function EventCalendar() {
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

export function DatePickerWithCustomIndicator() {
  return (
    <DatePicker className="w-72" fullWidth>
      <Label>Date</Label>
      <DatePicker.Group>
        <DatePicker.Input />
        <DatePicker.Trigger>
          <Text className="text-base text-muted">⌄</Text>
        </DatePicker.Trigger>
      </DatePicker.Group>
      <Description>Replace the default calendar icon by passing custom children.</Description>
      <DatePicker.Content>
        <EventCalendar />
      </DatePicker.Content>
    </DatePicker>
  );
}`,
  'date-picker-custom-styles': `import { Calendar, DatePicker, Label } from '@nh-kng/react-native-heroui';

export function DatePickerCustomStyles() {
  return (
    <DatePicker className="w-72" fullWidth variant="secondary">
      <Label>Event date</Label>
      <DatePicker.Group className="rounded-xl border border-border/80 bg-default shadow-sm">
        <DatePicker.Input />
        <DatePicker.Trigger className="text-muted" />
      </DatePicker.Group>
      <DatePicker.Content className="border border-border/80 shadow-sm">
        <Calendar accessibilityLabel="Event date" className="rounded-2xl bg-surface p-2">
          <Calendar.Header>
            <Calendar.Heading className="font-medium text-foreground" />
            <Calendar.PreviousButton className="text-muted hover:bg-default" />
            <Calendar.NextButton className="text-muted hover:bg-default" />
          </Calendar.Header>
          <Calendar.Grid>
            {(date) => <Calendar.Cell date={date} className="rounded-lg" />}
          </Calendar.Grid>
        </Calendar>
      </DatePicker.Content>
    </DatePicker>
  );
}`,
};

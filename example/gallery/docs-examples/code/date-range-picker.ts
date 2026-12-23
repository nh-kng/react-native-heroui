/** Source for previews in date-range-picker.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const dateRangePickerCode: Partial<Record<string, string>> = {
  'date-range-picker-basic': `import { DateRangePicker, Label, RangeCalendar } from '@nh-kng/react-native-heroui';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerBasic() {
  return (
    <DateRangePicker className="w-80" fullWidth>
      <Label>Trip dates</Label>
      <DateRangePicker.Group>
        <DateRangePicker.Input part="start" />
        <DateRangePicker.RangeSeparator />
        <DateRangePicker.Input part="end" />
        <DateRangePicker.Trigger />
      </DateRangePicker.Group>
      <DateRangePicker.Content>
        <TripCalendar />
      </DateRangePicker.Content>
    </DateRangePicker>
  );
}`,
  'date-range-picker-disabled': `import { getLocalTimeZone, today } from '@internationalized/date';
import { DateRangePicker, Description, Label, RangeCalendar } from '@nh-kng/react-native-heroui';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerDisabled() {
  const start = today(getLocalTimeZone());
  return (
    <DateRangePicker
      isDisabled
      className="w-80"
      fullWidth
      value={{ end: start.add({ days: 4 }), start }}>
      <Label>Trip dates</Label>
      <DateRangePicker.Group>
        <DateRangePicker.Input part="start" />
        <DateRangePicker.RangeSeparator />
        <DateRangePicker.Input part="end" />
        <DateRangePicker.Trigger />
      </DateRangePicker.Group>
      <Description>This date range picker is disabled.</Description>
      <DateRangePicker.Content>
        <TripCalendar />
      </DateRangePicker.Content>
    </DateRangePicker>
  );
}`,
  'date-range-picker-controlled': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Button,
  DateRangePicker,
  Description,
  Label,
  RangeCalendar,
  type DateRange,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerControlled() {
  const start = today(getLocalTimeZone());
  const [value, setValue] = useState<DateRange | null>({ end: start.add({ days: 4 }), start });
  return (
    <View className="w-80 gap-4">
      <DateRangePicker fullWidth value={value} onValueChange={setValue}>
        <Label>Trip dates</Label>
        <DateRangePicker.Group>
          <DateRangePicker.Input part="start" />
          <DateRangePicker.RangeSeparator />
          <DateRangePicker.Input part="end" />
          <DateRangePicker.Trigger />
        </DateRangePicker.Group>
        <DateRangePicker.Content>
          <TripCalendar />
        </DateRangePicker.Content>
      </DateRangePicker>
      <Description>
        {\`Current value: \${value ? \`\${value.start.toString()} -> \${value.end.toString()}\` : '(empty)'}\`}
      </Description>
      <View className="flex-row gap-2">
        <Button
          variant="tertiary"
          onPress={() => {
            const nextStart = today(getLocalTimeZone());
            setValue({ end: nextStart.add({ days: 6 }), start: nextStart });
          }}>
          Set week
        </Button>
        <Button variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}`,
  'date-range-picker-with-validation': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  DateRangePicker,
  FieldError,
  Label,
  RangeCalendar,
  Select,
  type DateRange,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerWithValidation() {
  const [value, setValue] = useState<DateRange | null>(null);
  const currentDate = today(getLocalTimeZone());
  const isInvalid =
    value != null && (value.start.compare(currentDate) < 0 || value.end.compare(value.start) < 0);
  return (
    <DateRangePicker
      isRequired
      className="w-80"
      fullWidth
      isInvalid={isInvalid}
      minValue={currentDate}
      value={value}
      onValueChange={setValue}>
      <Label>Booking period</Label>
      <DateRangePicker.Group>
        <DateRangePicker.Input part="start" />
        <DateRangePicker.RangeSeparator />
        <DateRangePicker.Input part="end" />
        <DateRangePicker.Trigger />
      </DateRangePicker.Group>
      <FieldError>Select a valid range starting today or later.</FieldError>
      <DateRangePicker.Content>
        <TripCalendar label="Booking period" />
      </DateRangePicker.Content>
    </DateRangePicker>
  );
}`,
  'date-range-picker-format-options': `import { getLocalTimeZone, parseDate, parseZonedDateTime } from '@internationalized/date';
import {
  DateRangePicker,
  Label,
  RangeCalendar,
  Select,
  Separator,
  Switch,
  type DateRange,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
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

export function DateRangePickerFormatOptions() {
  const [granularity, setGranularity] = useState<Granularity>('minute');
  const [hourCycle, setHourCycle] = useState<12 | 24>(12);
  const [hideTimeZone, setHideTimeZone] = useState(false);
  const [shouldForceLeadingZeros, setShouldForceLeadingZeros] = useState(false);
  const defaultValue: DateRange =
    granularity === 'day'
      ? { end: parseDate('2025-02-10'), start: parseDate('2025-02-03') }
      : {
          end: parseZonedDateTime(\`2026-02-10T18:45:00[\${getLocalTimeZone()}]\`),
          start: parseZonedDateTime(\`2026-02-03T08:45:00[\${getLocalTimeZone()}]\`),
        };
  return (
    <View className="max-w-full gap-4">
      <DateRangePicker
        key={granularity}
        className="min-w-72 max-w-full"
        defaultValue={defaultValue}
        granularity={granularity}
        hourCycle={hourCycle}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        webProps={{ hideTimeZone }}>
        <Label>Date range</Label>
        <DateRangePicker.Group className="native:h-auto native:flex-wrap native:py-2 web:max-w-full web:overflow-x-auto">
          <DateRangePicker.Input part="start" />
          <DateRangePicker.RangeSeparator />
          <DateRangePicker.Input
            className="flex-none web:flex-1"
            nativeProps={{ style: { paddingStart: 12 } }}
            part="end"
          />
          <DateRangePicker.Trigger />
        </DateRangePicker.Group>
        <DateRangePicker.Content>
          <TripCalendar />
        </DateRangePicker.Content>
      </DateRangePicker>
      <Separator className="my-1" />
      <Label className="text-xs font-medium text-muted">Format Options</Label>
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
      <View className="min-w-72 gap-2">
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
  'date-range-picker-form-example': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Button,
  DateRangePicker,
  Description,
  FieldError,
  Form,
  Label,
  RangeCalendar,
  Select,
  type DateRange,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerFormExample() {
  const [value, setValue] = useState<DateRange | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentDate = today(getLocalTimeZone());
  const isInvalid =
    value != null && (value.start.compare(currentDate) < 0 || value.end.compare(value.start) < 0);
  return (
    <Form
      accessibilityLabel="Trip"
      className="flex flex-col w-80 gap-3"
      onSubmit={() => {
        if (!value || isInvalid) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setValue(null);
          setIsSubmitting(false);
        }, 1200);
      }}>
      <DateRangePicker
        isRequired
        fullWidth
        isInvalid={isInvalid}
        minValue={currentDate}
        value={value}
        onValueChange={setValue}>
        <Label>Trip dates</Label>
        <DateRangePicker.Group>
          <DateRangePicker.Input part="start" />
          <DateRangePicker.RangeSeparator />
          <DateRangePicker.Input part="end" />
          <DateRangePicker.Trigger />
        </DateRangePicker.Group>
        {isInvalid ? (
          <FieldError>Please choose a valid range in the future.</FieldError>
        ) : (
          <Description>Select your check-in and check-out dates.</Description>
        )}
        <DateRangePicker.Content>
          <TripCalendar />
        </DateRangePicker.Content>
      </DateRangePicker>
      <Form.Submit>
        <Button className="w-full" isDisabled={!value || isInvalid} isLoading={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Form.Submit>
    </Form>
  );
}`,
  'date-range-picker-with-custom-indicator': `import { DateRangePicker, Description, Label, RangeCalendar } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function TripCalendar({ label = 'Trip dates' }: { label?: string }) {
  return (
    <RangeCalendar accessibilityLabel={label}>
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger />
        <RangeCalendar.PreviousButton />
        <RangeCalendar.NextButton />
      </RangeCalendar.Header>
      <RangeCalendar.Grid>{(date) => <RangeCalendar.Cell date={date} />}</RangeCalendar.Grid>
      <RangeCalendar.YearPickerGrid />
    </RangeCalendar>
  );
}

export function DateRangePickerWithCustomIndicator() {
  return (
    <DateRangePicker className="w-80" fullWidth>
      <Label>Trip dates</Label>
      <DateRangePicker.Group>
        <DateRangePicker.Input part="start" />
        <DateRangePicker.RangeSeparator />
        <DateRangePicker.Input part="end" />
        <DateRangePicker.Trigger>
          <Text className="text-base text-muted">⌄</Text>
        </DateRangePicker.Trigger>
      </DateRangePicker.Group>
      <Description>Replace the default calendar icon by passing custom children.</Description>
      <DateRangePicker.Content>
        <TripCalendar />
      </DateRangePicker.Content>
    </DateRangePicker>
  );
}`,
  'date-range-picker-custom-styles': `import { DateRangePicker, Label, RangeCalendar } from '@nh-kng/react-native-heroui';

export function DateRangePickerCustomStyles() {
  return (
    <DateRangePicker className="w-80" fullWidth variant="secondary">
      <Label>Stay dates</Label>
      <DateRangePicker.Group className="rounded-xl border border-border/80 bg-default shadow-sm">
        <DateRangePicker.Input part="start" />
        <DateRangePicker.RangeSeparator />
        <DateRangePicker.Input part="end" />
        <DateRangePicker.Trigger className="text-muted" />
      </DateRangePicker.Group>
      <DateRangePicker.Content className="border border-border/80 shadow-sm">
        <RangeCalendar accessibilityLabel="Stay dates" className="rounded-2xl bg-surface p-2">
          <RangeCalendar.Header>
            <RangeCalendar.Heading className="font-medium text-foreground" />
            <RangeCalendar.PreviousButton className="text-muted hover:bg-default" />
            <RangeCalendar.NextButton className="text-muted hover:bg-default" />
          </RangeCalendar.Header>
          <RangeCalendar.Grid>
            {(date) => <RangeCalendar.Cell date={date} className="rounded-lg" />}
          </RangeCalendar.Grid>
        </RangeCalendar>
      </DateRangePicker.Content>
    </DateRangePicker>
  );
}`,
};

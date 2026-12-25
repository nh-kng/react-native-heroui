import { getLocalTimeZone, parseDate, parseZonedDateTime, today } from '@internationalized/date';
import {
  Button,
  DateField,
  Description,
  FieldError,
  Form,
  Icon,
  Label,
  Select,
  Surface,
  Tooltip,
  Typography,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

function CalendarIcon() {
  return <Icon name="calendar" className="text-muted" />;
}

function ChevronDownIcon() {
  return <Icon name="chevron-down" className="text-muted" />;
}

export function DateFieldBasic() {
  return (
    <DateField className="w-[256px]">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input />
      </DateField.Group>
    </DateField>
  );
}

export function DateFieldWithPrefixIcon() {
  return (
    <DateField className="w-[256px]">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Prefix>
          <CalendarIcon />
        </DateField.Prefix>
        <DateField.Input />
      </DateField.Group>
    </DateField>
  );
}

export function DateFieldWithSuffixIcon() {
  return (
    <DateField className="w-[256px]">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input />
        <DateField.Suffix>
          <CalendarIcon />
        </DateField.Suffix>
      </DateField.Group>
    </DateField>
  );
}

export function DateFieldWithPrefixAndSuffix() {
  return (
    <DateField className="w-[256px]">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Prefix>
          <CalendarIcon />
        </DateField.Prefix>
        <DateField.Input />
        <DateField.Suffix>
          <ChevronDownIcon />
        </DateField.Suffix>
      </DateField.Group>
      <Description>Enter a date</Description>
    </DateField>
  );
}

export function DateFieldVariants() {
  return (
    <View className="gap-4">
      <DateField className="w-[256px]" variant="primary">
        <Label>Primary variant</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
      </DateField>
      <DateField className="w-[256px]" variant="secondary">
        <Label>Secondary variant</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
      </DateField>
    </View>
  );
}

export function DateFieldOnSurface() {
  return (
    <Surface className="flex flex-col w-full max-w-sm gap-4 rounded-3xl p-6">
      <DateField fullWidth variant="secondary">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>Enter a date</Description>
      </DateField>
      <DateField fullWidth variant="secondary">
        <Label>Appointment date</Label>
        <DateField.Group>
          <DateField.Prefix>
            <CalendarIcon />
          </DateField.Prefix>
          <DateField.Input />
        </DateField.Group>
        <Description>Enter a date for your appointment</Description>
      </DateField>
    </Surface>
  );
}

export function DateFieldWithDescription() {
  return (
    <View className="gap-4">
      <DateField className="w-[256px]">
        <Label>Birth date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>Enter your date of birth</Description>
      </DateField>
      <DateField className="w-[256px]">
        <Label>Appointment date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>Enter a date for your appointment</Description>
      </DateField>
    </View>
  );
}

export function DateFieldRequired() {
  return (
    <View className="gap-4">
      <DateField isRequired className="w-[256px]">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
      </DateField>
      <DateField isRequired className="w-[256px]">
        <Label>Start date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>Required field</Description>
      </DateField>
    </View>
  );
}

export function DateFieldDisabled() {
  return (
    <View className="gap-4">
      <DateField isDisabled className="w-[256px]" value={today(getLocalTimeZone())}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>This date field is disabled</Description>
      </DateField>
      <DateField isDisabled className="w-[256px]">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>This date field is disabled</Description>
      </DateField>
    </View>
  );
}

export function DateFieldFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-4">
      <DateField fullWidth>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
      </DateField>
      <DateField fullWidth>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Prefix>
            <CalendarIcon />
          </DateField.Prefix>
          <DateField.Input />
          <DateField.Suffix>
            <ChevronDownIcon />
          </DateField.Suffix>
        </DateField.Group>
      </DateField>
    </View>
  );
}

export function DateFieldInvalid() {
  return (
    <View className="gap-4">
      <DateField isInvalid isRequired className="w-[256px]">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <FieldError>Please enter a valid date</FieldError>
      </DateField>
      <DateField isInvalid className="w-[256px]">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <FieldError>Date must be in the future</FieldError>
      </DateField>
    </View>
  );
}

type Granularity = 'day' | 'hour' | 'minute' | 'second';

const granularityOptions = [
  { value: 'day', label: 'Day' },
  { value: 'hour', label: 'Hour' },
  { value: 'minute', label: 'Minute' },
  { value: 'second', label: 'Second' },
] as const;

function isGranularity(value: string | undefined): value is Granularity {
  return granularityOptions.some((option) => option.value === value);
}

export function DateFieldGranularity() {
  const [granularity, setGranularity] = useState<Granularity>('day');
  const defaultValue: DateValue =
    granularity === 'day'
      ? parseDate('2025-02-03')
      : parseZonedDateTime('2025-02-03T08:45:00[America/Los_Angeles]');
  return (
    <View className="flex-row flex-wrap gap-4">
      <DateField
        key={granularity}
        className="w-[256px]"
        defaultValue={defaultValue}
        granularity={granularity}>
        <Label>Appointment Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
      </DateField>
      <View className="gap-1">
        <View className="flex-row items-center gap-2">
          <Label>Granularity</Label>
          <Tooltip delay={0}>
            <Tooltip.Trigger>
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                webProps={{ 'aria-label': 'Granularity information' }}
                nativeProps={{ accessibilityLabel: 'Granularity information' }}>
                <Text className="text-sm text-muted">ⓘ</Text>
              </Button>
            </Tooltip.Trigger>
            <Tooltip.Content placement="bottom">
              <Typography.Paragraph type="body-sm">
                {
                  'Determines the smallest unit displayed in the date picker. By default, this is "day" for dates, and "minute" for times.'
                }
              </Typography.Paragraph>
            </Tooltip.Content>
          </Tooltip>
        </View>
        <Select
          className="w-[110px]"
          items={granularityOptions}
          value={granularity}
          onValueChange={(next) => {
            if (isGranularity(next)) setGranularity(next);
          }}
          webProps={{ 'aria-label': 'Granularity', variant: 'secondary' }}
          nativeProps={{ accessibilityLabel: 'Granularity' }}>
          <Select.Trigger>
            <Select.Value placeholder="Select granularity" />
          </Select.Trigger>
          <Select.Content>
            {granularityOptions.map((option) => (
              <Select.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Select.Content>
        </Select>
      </View>
    </View>
  );
}

export function DateFieldControlled() {
  const [value, setValue] = useState<DateValue | null>(null);
  return (
    <View className="gap-4">
      <DateField className="w-[256px]" value={value} onValueChange={setValue}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>{`Current value: ${value ? value.toString() : '(empty)'}`}</Description>
      </DateField>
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
}

export function DateFieldFormExample() {
  const [value, setValue] = useState<DateValue | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const todayDate = today(getLocalTimeZone());
  const isInvalid = value !== null && value.compare(todayDate) < 0;
  return (
    <Form
      accessibilityLabel="Appointment"
      className="flex flex-col w-[280px] max-w-full gap-4"
      onSubmit={() => {
        if (!value || isInvalid) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setSubmitted(value.toString());
          setValue(null);
          setIsSubmitting(false);
        }, 1500);
      }}>
      <DateField
        isRequired
        fullWidth
        isInvalid={isInvalid}
        minValue={todayDate}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setSubmitted(null);
        }}>
        <Label>Appointment date</Label>
        <DateField.Group>
          <DateField.Prefix>
            <CalendarIcon />
          </DateField.Prefix>
          <DateField.Input />
        </DateField.Group>
        {isInvalid ? (
          <FieldError>Date must be today or in the future</FieldError>
        ) : (
          <Description>Enter a date from today onwards</Description>
        )}
      </DateField>
      <Form.Submit>
        <Button
          className="w-full"
          isDisabled={!value || isInvalid}
          isLoading={isSubmitting}
          variant="primary">
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Form.Submit>
      {submitted !== null && <Description>{`Date submitted: ${submitted}`}</Description>}
    </Form>
  );
}

export function DateFieldWithValidation() {
  const [value, setValue] = useState<DateValue | null>(null);
  const todayDate = today(getLocalTimeZone());
  const isInvalid = value !== null && value.compare(todayDate) < 0;
  return (
    <View className="gap-4">
      <DateField
        isRequired
        className="w-[256px]"
        isInvalid={isInvalid}
        minValue={todayDate}
        value={value}
        onValueChange={setValue}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        {isInvalid ? (
          <FieldError>Date must be today or in the future</FieldError>
        ) : (
          <Description>Enter a date from today onwards</Description>
        )}
      </DateField>
    </View>
  );
}

export function DateFieldCustomStyles() {
  return (
    <DateField className="w-64" variant="secondary">
      <Label>Due date</Label>
      <DateField.Group className="rounded-xl border border-border/80 bg-default shadow-sm">
        <DateField.Input />
      </DateField.Group>
    </DateField>
  );
}

export const dateFieldDemos = {
  'date-field-basic': DateFieldBasic,
  'date-field-with-prefix-icon': DateFieldWithPrefixIcon,
  'date-field-with-suffix-icon': DateFieldWithSuffixIcon,
  'date-field-with-prefix-and-suffix': DateFieldWithPrefixAndSuffix,
  'date-field-variants': DateFieldVariants,
  'date-field-on-surface': DateFieldOnSurface,
  'date-field-with-description': DateFieldWithDescription,
  'date-field-required': DateFieldRequired,
  'date-field-disabled': DateFieldDisabled,
  'date-field-full-width': DateFieldFullWidth,
  'date-field-invalid': DateFieldInvalid,
  'date-field-granularity': DateFieldGranularity,
  'date-field-controlled': DateFieldControlled,
  'date-field-form-example': DateFieldFormExample,
  'date-field-with-validation': DateFieldWithValidation,
  'date-field-custom-styles': DateFieldCustomStyles,
};

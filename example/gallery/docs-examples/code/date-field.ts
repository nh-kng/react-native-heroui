/** Source for previews in date-field.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const dateFieldCode: Partial<Record<string, string>> = {
  'date-field-basic': `import { DateField, Label } from '@nh-kng/react-native-heroui';

export function DateFieldBasic() {
  return (
    <DateField className="w-[256px]">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input />
      </DateField.Group>
    </DateField>
  );
}`,
  'date-field-with-prefix-icon': `import { DateField, Label } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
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
}`,
  'date-field-with-suffix-icon': `import { DateField, Label } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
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
}`,
  'date-field-with-prefix-and-suffix': `import { DateField, Description, Label } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
}

function ChevronDownIcon() {
  return <Text className="text-sm text-muted">⌄</Text>;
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
}`,
  'date-field-variants': `import { DateField, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'date-field-on-surface': `import { DateField, Description, Label, Surface } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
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
}`,
  'date-field-with-description': `import { DateField, Description, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'date-field-required': `import { DateField, Description, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'date-field-disabled': `import { getLocalTimeZone, today } from '@internationalized/date';
import { DateField, Description, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'date-field-full-width': `import { DateField, Label } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
}

function ChevronDownIcon() {
  return <Text className="text-sm text-muted">⌄</Text>;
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
}`,
  'date-field-invalid': `import { DateField, FieldError, Label } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'date-field-granularity': `import { parseDate, parseZonedDateTime } from '@internationalized/date';
import {
  Button,
  DateField,
  Label,
  Select,
  Tooltip,
  Typography,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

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
}`,
  'date-field-controlled': `import { getLocalTimeZone, today } from '@internationalized/date';
import { Button, DateField, Description, Label, type DateValue } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function DateFieldControlled() {
  const [value, setValue] = useState<DateValue | null>(null);
  return (
    <View className="gap-4">
      <DateField className="w-[256px]" value={value} onValueChange={setValue}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input />
        </DateField.Group>
        <Description>{\`Current value: \${value ? value.toString() : '(empty)'}\`}</Description>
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
}`,
  'date-field-form-example': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  Button,
  DateField,
  Description,
  FieldError,
  Form,
  Label,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function CalendarIcon() {
  return <Text className="text-sm text-muted">📅</Text>;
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
      {submitted !== null && <Description>{\`Date submitted: \${submitted}\`}</Description>}
    </Form>
  );
}`,
  'date-field-with-validation': `import { getLocalTimeZone, today } from '@internationalized/date';
import {
  DateField,
  Description,
  FieldError,
  Label,
  type DateValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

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
}`,
  'date-field-custom-styles': `import { DateField, Label } from '@nh-kng/react-native-heroui';

export function DateFieldCustomStyles() {
  return (
    <DateField className="w-64" variant="secondary">
      <Label>Due date</Label>
      <DateField.Group className="rounded-xl border border-border/80 bg-default shadow-sm">
        <DateField.Input />
      </DateField.Group>
    </DateField>
  );
}`,
};

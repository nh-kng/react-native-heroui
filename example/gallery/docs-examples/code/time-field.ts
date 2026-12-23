/** Source for previews in time-field.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const timeFieldCode: Partial<Record<string, string>> = {
  'time-field-basic': `import { Time } from '@internationalized/date';
import { Label, TimeField } from '@nh-kng/react-native-heroui';

export function TimeFieldBasic() {
  return (
    <TimeField className="w-[256px]">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Input />
      </TimeField.Group>
    </TimeField>
  );
}`,
  'time-field-with-prefix-icon': `import { Time } from '@internationalized/date';
import { Label, TimeField } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

export function TimeFieldWithPrefixIcon() {
  return (
    <TimeField className="w-[256px]">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Prefix>
          <ClockIcon />
        </TimeField.Prefix>
        <TimeField.Input />
      </TimeField.Group>
    </TimeField>
  );
}`,
  'time-field-with-suffix-icon': `import { Time } from '@internationalized/date';
import { Label, TimeField } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

export function TimeFieldWithSuffixIcon() {
  return (
    <TimeField className="w-[256px]">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Input />
        <TimeField.Suffix>
          <ClockIcon />
        </TimeField.Suffix>
      </TimeField.Group>
    </TimeField>
  );
}`,
  'time-field-with-prefix-and-suffix': `import { Time } from '@internationalized/date';
import { Description, Label, TimeField } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

function ChevronDownIcon() {
  return <Text className="text-sm text-muted">⌄</Text>;
}

export function TimeFieldWithPrefixAndSuffix() {
  return (
    <TimeField className="w-[256px]">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Prefix>
          <ClockIcon />
        </TimeField.Prefix>
        <TimeField.Input />
        <TimeField.Suffix>
          <ChevronDownIcon />
        </TimeField.Suffix>
      </TimeField.Group>
      <Description>Enter a time</Description>
    </TimeField>
  );
}`,
  'time-field-on-surface': `import { Time } from '@internationalized/date';
import { Description, Label, Surface, TimeField } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

export function TimeFieldOnSurface() {
  return (
    <Surface className="flex flex-col w-full max-w-sm gap-4 rounded-3xl p-6">
      <TimeField fullWidth variant="secondary">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>Enter a time</Description>
      </TimeField>
      <TimeField fullWidth variant="secondary">
        <Label>Appointment time</Label>
        <TimeField.Group>
          <TimeField.Prefix>
            <ClockIcon />
          </TimeField.Prefix>
          <TimeField.Input />
        </TimeField.Group>
        <Description>Enter a time for your appointment</Description>
      </TimeField>
    </Surface>
  );
}`,
  'time-field-with-description': `import { Description, Label, TimeField } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function TimeFieldWithDescription() {
  return (
    <View className="gap-4">
      <TimeField className="w-[256px]">
        <Label>Start time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>Enter the start time</Description>
      </TimeField>
      <TimeField className="w-[256px]">
        <Label>End time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>Enter the end time</Description>
      </TimeField>
    </View>
  );
}`,
  'time-field-required': `import { Time } from '@internationalized/date';
import { Description, Label, TimeField } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function TimeFieldRequired() {
  return (
    <View className="gap-4">
      <TimeField isRequired className="w-[256px]">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
      </TimeField>
      <TimeField isRequired className="w-[256px]">
        <Label>Appointment time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>Required field</Description>
      </TimeField>
    </View>
  );
}`,
  'time-field-disabled': `import { Time, getLocalTimeZone, now } from '@internationalized/date';
import { Description, Label, TimeField } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

function currentTime() {
  const current = now(getLocalTimeZone());
  return new Time(current.hour, current.minute, current.second);
}

export function TimeFieldDisabled() {
  return (
    <View className="gap-4">
      <TimeField isDisabled className="w-[256px]" value={currentTime()}>
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>This time field is disabled</Description>
      </TimeField>
      <TimeField isDisabled className="w-[256px]">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>This time field is disabled</Description>
      </TimeField>
    </View>
  );
}`,
  'time-field-full-width': `import { Time } from '@internationalized/date';
import { Label, TimeField } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

function ChevronDownIcon() {
  return <Text className="text-sm text-muted">⌄</Text>;
}

export function TimeFieldFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-4">
      <TimeField fullWidth>
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
      </TimeField>
      <TimeField fullWidth>
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Prefix>
            <ClockIcon />
          </TimeField.Prefix>
          <TimeField.Input />
          <TimeField.Suffix>
            <ChevronDownIcon />
          </TimeField.Suffix>
        </TimeField.Group>
      </TimeField>
    </View>
  );
}`,
  'time-field-invalid': `import { Time } from '@internationalized/date';
import { FieldError, Label, TimeField } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function TimeFieldInvalid() {
  return (
    <View className="gap-4">
      <TimeField isInvalid isRequired className="w-[256px]">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <FieldError>Please enter a valid time</FieldError>
      </TimeField>
      <TimeField isInvalid className="w-[256px]">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <FieldError>Time must be within business hours</FieldError>
      </TimeField>
    </View>
  );
}`,
  'time-field-controlled': `import { Time, getLocalTimeZone, now } from '@internationalized/date';
import { Button, Description, Label, TimeField, type TimeValue } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function currentTime() {
  const current = now(getLocalTimeZone());
  return new Time(current.hour, current.minute, current.second);
}

export function TimeFieldControlled() {
  const [value, setValue] = useState<TimeValue | null>(null);
  return (
    <View className="gap-4">
      <TimeField className="w-[256px]" value={value} onValueChange={setValue}>
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        <Description>{\`Current value: \${value ? value.toString() : '(empty)'}\`}</Description>
      </TimeField>
      <View className="flex-row gap-2">
        <Button variant="tertiary" onPress={() => setValue(currentTime())}>
          Set now
        </Button>
        <Button variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </View>
    </View>
  );
}`,
  'time-field-form-example': `import { Time, parseTime, toTime } from '@internationalized/date';
import {
  Button,
  Description,
  FieldError,
  Form,
  Label,
  TimeField,
  type TimeValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

const minTime = parseTime('09:00');

const maxTime = parseTime('17:00');

function asTime(value: TimeValue | null) {
  if (!value) return null;
  return value instanceof Time ? value : toTime(value);
}

function isOutsideBusinessHours(value: Time | null) {
  return value !== null && (value.compare(minTime) < 0 || value.compare(maxTime) > 0);
}

export function TimeFieldFormExample() {
  const [value, setValue] = useState<Time | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const isInvalid = isOutsideBusinessHours(value);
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
      <TimeField
        isRequired
        fullWidth
        isInvalid={isInvalid}
        maxValue={maxTime}
        minValue={minTime}
        value={value}
        onValueChange={(next) => {
          setValue(asTime(next));
          setSubmitted(null);
        }}>
        <Label>Appointment time</Label>
        <TimeField.Group>
          <TimeField.Prefix>
            <ClockIcon />
          </TimeField.Prefix>
          <TimeField.Input />
        </TimeField.Group>
        {isInvalid ? (
          <FieldError>Time must be between 9:00 AM and 5:00 PM</FieldError>
        ) : (
          <Description>Enter a time between 9:00 AM and 5:00 PM</Description>
        )}
      </TimeField>
      <Form.Submit>
        <Button
          className="w-full"
          isDisabled={!value || isInvalid}
          isLoading={isSubmitting}
          variant="primary">
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Form.Submit>
      {submitted !== null && <Description>{\`Time submitted: \${submitted}\`}</Description>}
    </Form>
  );
}`,
  'time-field-with-validation': `import { Time, parseTime, toTime } from '@internationalized/date';
import {
  Description,
  FieldError,
  Label,
  TimeField,
  type TimeValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const minTime = parseTime('09:00');

const maxTime = parseTime('17:00');

function asTime(value: TimeValue | null) {
  if (!value) return null;
  return value instanceof Time ? value : toTime(value);
}

function isOutsideBusinessHours(value: Time | null) {
  return value !== null && (value.compare(minTime) < 0 || value.compare(maxTime) > 0);
}

export function TimeFieldWithValidation() {
  const [value, setValue] = useState<Time | null>(null);
  const isInvalid = isOutsideBusinessHours(value);
  return (
    <View className="gap-4">
      <TimeField
        isRequired
        className="w-[256px]"
        isInvalid={isInvalid}
        maxValue={maxTime}
        minValue={minTime}
        value={value}
        onValueChange={(next) => setValue(asTime(next))}>
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input />
        </TimeField.Group>
        {isInvalid ? (
          <FieldError>Time must be between 9:00 AM and 5:00 PM</FieldError>
        ) : (
          <Description>Enter a time between 9:00 AM and 5:00 PM</Description>
        )}
      </TimeField>
    </View>
  );
}`,
  'time-field-custom-styles': `import { Description, Label, TimeField } from '@nh-kng/react-native-heroui';

export function TimeFieldCustomStyles() {
  return (
    <TimeField className="w-full max-w-48 gap-1.5">
      <Label className="font-medium text-foreground">Reminder time</Label>
      <Description>Daily check-in notification.</Description>
      <TimeField.Group className="rounded-xl border border-border/80 bg-surface px-2 py-1 shadow-sm">
        <TimeField.Input className="text-foreground" />
      </TimeField.Group>
    </TimeField>
  );
}`,
};

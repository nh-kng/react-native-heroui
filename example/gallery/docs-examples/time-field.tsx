import { Time, getLocalTimeZone, now, parseTime, toTime } from '@internationalized/date';
import {
  Button,
  Description,
  FieldError,
  Form,
  Label,
  Surface,
  TimeField,
  type TimeValue,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

function ClockIcon() {
  return <Text className="text-sm text-muted">🕘</Text>;
}

function ChevronDownIcon() {
  return <Text className="text-sm text-muted">⌄</Text>;
}

function currentTime() {
  const current = now(getLocalTimeZone());
  return new Time(current.hour, current.minute, current.second);
}

export function TimeFieldBasic() {
  return (
    <TimeField className="w-[256px]">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Input />
      </TimeField.Group>
    </TimeField>
  );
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
}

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
}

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
}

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
        <Description>{`Current value: ${value ? value.toString() : '(empty)'}`}</Description>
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
      {submitted !== null && <Description>{`Time submitted: ${submitted}`}</Description>}
    </Form>
  );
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
}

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
}

export const timeFieldDemos = {
  'time-field-basic': TimeFieldBasic,
  'time-field-with-prefix-icon': TimeFieldWithPrefixIcon,
  'time-field-with-suffix-icon': TimeFieldWithSuffixIcon,
  'time-field-with-prefix-and-suffix': TimeFieldWithPrefixAndSuffix,
  'time-field-on-surface': TimeFieldOnSurface,
  'time-field-with-description': TimeFieldWithDescription,
  'time-field-required': TimeFieldRequired,
  'time-field-disabled': TimeFieldDisabled,
  'time-field-full-width': TimeFieldFullWidth,
  'time-field-invalid': TimeFieldInvalid,
  'time-field-controlled': TimeFieldControlled,
  'time-field-form-example': TimeFieldFormExample,
  'time-field-with-validation': TimeFieldWithValidation,
  'time-field-custom-styles': TimeFieldCustomStyles,
};

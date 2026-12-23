import {
  Button,
  Description,
  FieldError,
  Form,
  Label,
  NumberField,
  Surface,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

export function NumberFieldBasic() {
  return (
    <NumberField className="w-full max-w-64" defaultValue={1024} minValue={0}>
      <Label>Width</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input className="w-[120px]" />
        <NumberField.IncrementButton />
      </NumberField.Group>
    </NumberField>
  );
}

export function NumberFieldVariants() {
  return (
    <View className="gap-4">
      <NumberField defaultValue={100} minValue={0} variant="primary">
        <Label>Primary variant</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField defaultValue={100} minValue={0} variant="secondary">
        <Label>Secondary variant</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </View>
  );
}

export function NumberFieldOnSurface() {
  return (
    <Surface className="flex flex-col w-full max-w-[280px] gap-4 rounded-3xl p-6">
      <NumberField defaultValue={1024} minValue={0} variant="secondary">
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Enter the width in pixels</Description>
      </NumberField>
      <NumberField
        defaultValue={0.5}
        formatOptions={{ style: 'percent' }}
        maxValue={1}
        minValue={0}
        step={0.1}
        variant="secondary">
        <Label>Percentage</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Value must be between 0 and 100</Description>
      </NumberField>
    </Surface>
  );
}

export function NumberFieldWithDescription() {
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField defaultValue={1024} minValue={0}>
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Enter the width in pixels</Description>
      </NumberField>
      <NumberField
        defaultValue={0.5}
        formatOptions={{ style: 'percent' }}
        maxValue={1}
        minValue={0}
        step={0.1}>
        <Label>Percentage</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Value must be between 0 and 100</Description>
      </NumberField>
    </View>
  );
}

export function NumberFieldRequired() {
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField isRequired minValue={0}>
        <Label>Quantity</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField isRequired defaultValue={1} maxValue={10} minValue={1}>
        <Label>Rating</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Rate from 1 to 10</Description>
      </NumberField>
    </View>
  );
}

export function NumberFieldDisabled() {
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField isDisabled defaultValue={1024} minValue={0}>
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Enter the width in pixels</Description>
      </NumberField>
      <NumberField
        isDisabled
        defaultValue={0.5}
        formatOptions={{ style: 'percent' }}
        maxValue={1}
        minValue={0}
        step={0.1}>
        <Label>Percentage</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>Value must be between 0 and 100</Description>
      </NumberField>
    </View>
  );
}

export function NumberFieldFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-4">
      <NumberField fullWidth defaultValue={1024} minValue={0}>
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </View>
  );
}

export function NumberFieldValidation() {
  const [quantity, setQuantity] = useState(-5);
  const [percentage, setPercentage] = useState(1.5);
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField
        isRequired
        isInvalid={!(quantity >= 0)}
        value={quantity}
        onValueChange={setQuantity}>
        <Label>Quantity</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        {!(quantity >= 0) && <FieldError>Quantity must be greater than or equal to 0</FieldError>}
      </NumberField>
      <NumberField
        isInvalid={percentage < 0 || percentage > 1}
        formatOptions={{ style: 'percent' }}
        step={0.1}
        value={percentage}
        onValueChange={setPercentage}>
        <Label>Percentage</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        {(percentage < 0 || percentage > 1) && (
          <FieldError>Percentage must be between 0 and 100</FieldError>
        )}
      </NumberField>
    </View>
  );
}

export function NumberFieldControlled() {
  const [value, setValue] = useState(1024);
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField minValue={0} value={value} onValueChange={setValue}>
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>{`Current value: ${Number.isNaN(value) ? '' : value}`}</Description>
      </NumberField>
      <View className="flex-row gap-2">
        <Button variant="tertiary" onPress={() => setValue(0)}>
          Reset to 0
        </Button>
        <Button variant="tertiary" onPress={() => setValue(2048)}>
          Set to 2048
        </Button>
      </View>
    </View>
  );
}

const stepValues = [1, 5, 10];

export function NumberFieldWithStep() {
  return (
    <View className="w-full max-w-64 gap-4">
      {stepValues.map((step) => (
        <NumberField key={step} defaultValue={0} maxValue={100} minValue={0} step={step}>
          <Label>{`Step: ${step}`}</Label>
          <NumberField.Group>
            <NumberField.DecrementButton />
            <NumberField.Input className="w-[120px]" />
            <NumberField.IncrementButton />
          </NumberField.Group>
          <Description>{`Increments by ${step}`}</Description>
        </NumberField>
      ))}
    </View>
  );
}

const formatExamples: {
  label: string;
  description: string;
  defaultValue: number;
  formatOptions: Intl.NumberFormatOptions;
  maxValue?: number;
  step?: number;
}[] = [
  {
    label: 'Currency (EUR - Accounting)',
    description: 'Accounting format with EUR currency',
    defaultValue: 99,
    formatOptions: { currency: 'EUR', currencySign: 'accounting', style: 'currency' },
  },
  {
    label: 'Currency (USD)',
    description: 'Standard USD currency format',
    defaultValue: 99.99,
    formatOptions: { currency: 'USD', style: 'currency' },
  },
  {
    label: 'Percentage',
    description: 'Percentage format (0-1, where 0.5 = 50%)',
    defaultValue: 0.5,
    formatOptions: { style: 'percent' },
    maxValue: 1,
    step: 0.01,
  },
  {
    label: 'Decimal (2 decimal places)',
    description: 'Decimal format with 2 decimal places',
    defaultValue: 1234.56,
    formatOptions: { maximumFractionDigits: 2, minimumFractionDigits: 2, style: 'decimal' },
  },
  {
    label: 'Unit (Kilograms)',
    description: 'Unit format with kilograms',
    defaultValue: 1000,
    formatOptions: { style: 'unit', unit: 'kilogram', unitDisplay: 'short' },
  },
];

export function NumberFieldWithFormatOptions() {
  return (
    <View className="w-full max-w-64 gap-4">
      {formatExamples.map(({ label, description, defaultValue, formatOptions, maxValue, step }) => (
        <NumberField
          key={label}
          defaultValue={defaultValue}
          formatOptions={formatOptions}
          minValue={0}
          maxValue={maxValue}
          step={step}>
          <Label>{label}</Label>
          <NumberField.Group>
            <NumberField.DecrementButton />
            <NumberField.Input className="w-[120px]" />
            <NumberField.IncrementButton />
          </NumberField.Group>
          <Description>{description}</Description>
        </NumberField>
      ))}
    </View>
  );
}

const stockAvailable = 3;

export function NumberFieldFormExample() {
  const [value, setValue] = useState(Number.NaN);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ordered, setOrdered] = useState<number | null>(null);
  const isOutOfStock = value > stockAvailable;
  const isValid = value >= 1 && value <= stockAvailable;
  return (
    <Form
      accessibilityLabel="Order"
      className="flex flex-col w-[280px] max-w-full gap-4"
      onSubmit={() => {
        if (!isValid) return;
        setIsSubmitting(true);
        setTimeout(() => {
          setOrdered(value);
          setValue(Number.NaN);
          setIsSubmitting(false);
        }, 1500);
      }}>
      <NumberField
        isRequired
        isInvalid={isOutOfStock}
        maxValue={5}
        minValue={1}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setOrdered(null);
        }}>
        <Label>Order quantity</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        {isOutOfStock ? (
          <FieldError>{`Only ${stockAvailable} items left in stock`}</FieldError>
        ) : (
          <Description>{`Only ${stockAvailable} items available`}</Description>
        )}
      </NumberField>
      <Form.Submit>
        <Button className="w-full" isDisabled={!isValid} isLoading={isSubmitting} variant="primary">
          {isSubmitting ? 'Processing...' : 'Place Order'}
        </Button>
      </Form.Submit>
      {ordered !== null && <Description>{`Ordered ${ordered} items.`}</Description>}
    </Form>
  );
}

export function NumberFieldWithValidation() {
  const [value, setValue] = useState(Number.NaN);
  const isInvalid = value < 0 || value > 1;
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField
        isRequired
        formatOptions={{ style: 'percent' }}
        isInvalid={isInvalid}
        step={0.1}
        value={value}
        onValueChange={setValue}>
        <Label>Percentage</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        {isInvalid ? (
          <FieldError>Percentage must be between 0 and 100</FieldError>
        ) : (
          <Description>Enter a value between 0 and 100</Description>
        )}
      </NumberField>
    </View>
  );
}

export function NumberFieldCustomIcons() {
  return (
    <View className="w-full max-w-64 gap-4">
      <NumberField defaultValue={1024} minValue={0}>
        <Label>Width (Custom Icons)</Label>
        <NumberField.Group>
          <NumberField.DecrementButton>
            <Text className="text-base text-foreground">⊖</Text>
          </NumberField.DecrementButton>
          <NumberField.Input className="w-[120px]" />
          <NumberField.IncrementButton>
            <Text className="text-base text-foreground">⊕</Text>
          </NumberField.IncrementButton>
        </NumberField.Group>
        <Description>Custom icon children</Description>
      </NumberField>
    </View>
  );
}

export function NumberFieldWithChevrons() {
  return (
    <NumberField
      className="w-full max-w-64"
      defaultValue={99}
      minValue={0}
      formatOptions={{ currency: 'EUR', currencySign: 'accounting', style: 'currency' }}>
      <Label>Number field with chevrons</Label>
      <NumberField.Group className="flex flex-row">
        <NumberField.Input className="flex-1" />
        <View className="h-full border-s border-field-placeholder/15">
          <NumberField.IncrementButton className="h-1/2 w-6 items-center justify-center rounded-none border-0 pt-0.5">
            <Text className="text-[11px] text-foreground">⌃</Text>
          </NumberField.IncrementButton>
          <NumberField.DecrementButton className="h-1/2 w-6 items-center justify-center rounded-none border-0 pb-0.5">
            <Text className="text-[11px] text-foreground">⌄</Text>
          </NumberField.DecrementButton>
        </View>
      </NumberField.Group>
    </NumberField>
  );
}

export function NumberFieldCustomStyles() {
  return (
    <NumberField className="w-full max-w-48" defaultValue={2} minValue={1} variant="secondary">
      <Label className="font-medium text-foreground">Guests</Label>
      <NumberField.Group className="rounded-xl bg-default">
        <NumberField.DecrementButton className="text-muted hover:text-foreground" />
        <NumberField.Input className="text-center tabular-nums" />
        <NumberField.IncrementButton className="text-muted hover:text-foreground" />
      </NumberField.Group>
    </NumberField>
  );
}

export const numberFieldDemos = {
  'number-field-basic': NumberFieldBasic,
  'number-field-variants': NumberFieldVariants,
  'number-field-on-surface': NumberFieldOnSurface,
  'number-field-with-description': NumberFieldWithDescription,
  'number-field-required': NumberFieldRequired,
  'number-field-disabled': NumberFieldDisabled,
  'number-field-full-width': NumberFieldFullWidth,
  'number-field-validation': NumberFieldValidation,
  'number-field-controlled': NumberFieldControlled,
  'number-field-with-step': NumberFieldWithStep,
  'number-field-with-format-options': NumberFieldWithFormatOptions,
  'number-field-form-example': NumberFieldFormExample,
  'number-field-with-validation': NumberFieldWithValidation,
  'number-field-custom-icons': NumberFieldCustomIcons,
  'number-field-with-chevrons': NumberFieldWithChevrons,
  'number-field-custom-styles': NumberFieldCustomStyles,
};

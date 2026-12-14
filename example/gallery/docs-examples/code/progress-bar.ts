/** Source for previews in progress-bar.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const progressBarCode: Partial<Record<string, string>> = {
  'progress-bar-basic': `import { Label, ProgressBar } from '@nh-kng/react-native-heroui';

export function ProgressBarBasic() {
  return (
    <ProgressBar accessibilityLabel="Loading" className="w-64">
      <Label>Loading</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}`,
  'progress-bar-sizes': `import { Label, ProgressBar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ProgressBarSizes() {
  return (
    <View className="w-64 gap-6">
      {(
        [
          ['Small', 'sm', 40],
          ['Medium', 'md', 60],
          ['Large', 'lg', 80],
        ] as const
      ).map(([label, size, value]) => (
        <ProgressBar key={size} accessibilityLabel={label} size={size} value={value}>
          <Label>{label}</Label>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      ))}
    </View>
  );
}`,
  'progress-bar-colors': `import { Label, ProgressBar } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ProgressBarColors() {
  return (
    <View className="w-64 gap-6">
      {(
        [
          ['Default', 'default'],
          ['Accent', 'accent'],
          ['Success', 'success'],
          ['Warning', 'warning'],
          ['Danger', 'danger'],
        ] as const
      ).map(([label, color]) => (
        <ProgressBar key={color} accessibilityLabel={label} color={color} value={50}>
          <Label>{label}</Label>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      ))}
    </View>
  );
}`,
  'progress-bar-without-label': `import { ProgressBar } from '@nh-kng/react-native-heroui';

export function ProgressBarWithoutLabel() {
  return (
    <ProgressBar accessibilityLabel="Loading progress" className="w-64" value={45}>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}`,
  'progress-bar-indeterminate': `import { Label, ProgressBar } from '@nh-kng/react-native-heroui';

export function ProgressBarIndeterminate() {
  return (
    <ProgressBar isIndeterminate accessibilityLabel="Loading" className="w-64">
      <Label>Loading...</Label>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}`,
  'progress-bar-custom-value': `import { Label, NumberField, ProgressBar, Select, Separator } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const formatStyleOptions = [
  { label: 'Currency', value: 'currency' },
  { label: 'Percent', value: 'percent' },
  { label: 'Decimal', value: 'decimal' },
  { label: 'Unit', value: 'unit' },
];

const formatOptionsMap: Record<string, Intl.NumberFormatOptions> = {
  currency: { currency: 'USD', style: 'currency' },
  decimal: { style: 'decimal' },
  percent: { style: 'percent' },
  unit: { style: 'unit', unit: 'mile' },
};

function OptionField({
  label,
  value,
  minValue,
  maxValue,
  onChange,
}: {
  label: string;
  value: number;
  minValue: number;
  maxValue: number;
  onChange: (value: number) => void;
}) {
  return (
    <NumberField
      maxValue={maxValue}
      minValue={minValue}
      value={value}
      variant="secondary"
      onValueChange={(next) => {
        if (next !== undefined && !Number.isNaN(next)) onChange(next);
      }}>
      <Label>{label}</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
    </NumberField>
  );
}

export function ProgressBarCustomValue() {
  const [value, setValue] = useState(750);
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(1000);
  const [format, setFormat] = useState<string>('percent');
  return (
    <View className="w-full gap-6 md:flex-row md:items-center md:gap-10">
      <View className="w-full max-w-md flex-1 items-center">
        <ProgressBar
          accessibilityLabel="Revenue"
          className="w-full max-w-52"
          formatOptions={formatOptionsMap[format]}
          maxValue={maxValue}
          minValue={minValue}
          value={value}>
          <Label>Progress</Label>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      </View>
      <Separator className="md:hidden" />
      <View className="max-w-52 gap-3">
        <Label className="text-xs font-medium text-muted">Options</Label>
        <OptionField
          label="Value"
          maxValue={maxValue}
          minValue={minValue}
          value={value}
          onChange={setValue}
        />
        <OptionField
          label="Min Value"
          maxValue={maxValue - 1}
          minValue={0}
          value={minValue}
          onChange={(next) => {
            setMinValue(next);
            if (value < next) setValue(next);
          }}
        />
        <OptionField
          label="Max Value"
          maxValue={2000}
          minValue={minValue + 1}
          value={maxValue}
          onChange={(next) => {
            setMaxValue(next);
            if (value > next) setValue(next);
          }}
        />
        <Select
          items={formatStyleOptions}
          value={format}
          webProps={{ variant: 'secondary' }}
          onValueChange={(next) => {
            if (next) setFormat(next);
          }}>
          <Label>Format</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content />
        </Select>
      </View>
    </View>
  );
}`,
  'progress-bar-custom-styles': `import { Label, ProgressBar } from '@nh-kng/react-native-heroui';

export function ProgressBarCustomStyles() {
  return (
    <ProgressBar accessibilityLabel="Upload progress" className="w-64" value={45}>
      <Label className="font-medium text-foreground">Uploading resume.pdf</Label>
      <ProgressBar.Output className="text-xs text-muted tabular-nums" />
      <ProgressBar.Track className="rounded-full bg-default">
        <ProgressBar.Fill className="rounded-full bg-accent" />
      </ProgressBar.Track>
    </ProgressBar>
  );
}`,
};

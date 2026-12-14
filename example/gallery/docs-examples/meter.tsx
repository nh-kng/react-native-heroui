import { Label, Meter } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function MeterBasic() {
  return (
    <Meter accessibilityLabel="Storage" className="w-64">
      <Label>Storage</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}

export function MeterSizes() {
  return (
    <View className="w-64 gap-6">
      {(
        [
          ['Small', 'sm', 'success', 40],
          ['Medium', 'md', 'accent', 60],
          ['Large', 'lg', 'warning', 80],
        ] as const
      ).map(([label, size, color, value]) => (
        <Meter key={size} color={color} size={size} value={value}>
          <Label>{label}</Label>
          <Meter.Output />
          <Meter.Track>
            <Meter.Fill />
          </Meter.Track>
        </Meter>
      ))}
    </View>
  );
}

export function MeterColors() {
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
        <Meter key={color} color={color} value={50}>
          <Label>{label}</Label>
          <Meter.Output />
          <Meter.Track>
            <Meter.Fill />
          </Meter.Track>
        </Meter>
      ))}
    </View>
  );
}

export function MeterWithoutLabel() {
  return (
    <Meter accessibilityLabel="Storage usage" className="w-64" value={45}>
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}

export function MeterCustomValue() {
  return (
    <Meter
      className="w-64"
      formatOptions={{ currency: 'USD', style: 'currency' }}
      maxValue={1000}
      minValue={0}
      value={750}>
      <Label>Revenue</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}

export function MeterCustomStyles() {
  return (
    <Meter accessibilityLabel="Storage used" className="w-64" value={68}>
      <Label className="font-medium text-foreground">Storage used</Label>
      <Meter.Output className="text-muted tabular-nums" />
      <Meter.Track className="rounded-full bg-default">
        <Meter.Fill className="rounded-full bg-warning" />
      </Meter.Track>
    </Meter>
  );
}

export const meterDemos = {
  'meter-basic': MeterBasic,
  'meter-sizes': MeterSizes,
  'meter-colors': MeterColors,
  'meter-without-label': MeterWithoutLabel,
  'meter-custom-value': MeterCustomValue,
  'meter-custom-styles': MeterCustomStyles,
};

/** Source for previews in meter.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const meterCode: Partial<Record<string, string>> = {
  'meter-basic': `import { Label, Meter } from '@nh-kng/react-native-heroui';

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
}`,
  'meter-sizes': `import { Label, Meter } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'meter-colors': `import { Label, Meter } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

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
}`,
  'meter-without-label': `import { Meter } from '@nh-kng/react-native-heroui';

export function MeterWithoutLabel() {
  return (
    <Meter accessibilityLabel="Storage usage" className="w-64" value={45}>
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}`,
  'meter-custom-value': `import { Label, Meter } from '@nh-kng/react-native-heroui';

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
}`,
  'meter-custom-styles': `import { Label, Meter } from '@nh-kng/react-native-heroui';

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
}`,
};

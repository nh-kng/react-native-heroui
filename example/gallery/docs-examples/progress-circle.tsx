import { Label, ProgressCircle } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

function Circle({
  label,
  value,
  size,
  color,
  isIndeterminate,
}: {
  label: string;
  value?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'default' | 'accent' | 'success' | 'warning' | 'danger';
  isIndeterminate?: boolean;
}) {
  return (
    <ProgressCircle
      accessibilityLabel={label}
      color={color}
      isIndeterminate={isIndeterminate}
      size={size}
      value={value}>
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
  );
}

export function ProgressCircleBasic() {
  return (
    <View className="self-center">
      <Circle label="Loading" />
    </View>
  );
}

export function ProgressCircleSizes() {
  return (
    <View className="flex-row items-center gap-6">
      <Circle label="Loading" size="sm" value={40} />
      <Circle label="Loading" size="md" value={60} />
      <Circle label="Loading" size="lg" value={80} />
    </View>
  );
}

export function ProgressCircleColors() {
  return (
    <View className="flex-row items-center gap-6">
      {(
        [
          ['Default', 'default'],
          ['Accent', 'accent'],
          ['Success', 'success'],
          ['Warning', 'warning'],
          ['Danger', 'danger'],
        ] as const
      ).map(([label, color]) => (
        <Circle key={color} color={color} label={label} value={60} />
      ))}
    </View>
  );
}

export function ProgressCircleIndeterminate() {
  return (
    <View className="self-center">
      <Circle isIndeterminate label="Loading" />
    </View>
  );
}

export function ProgressCircleWithLabel() {
  return (
    <View className="flex-row items-center gap-3">
      <Circle label="Loading" value={75} />
      <Label>75% Complete</Label>
    </View>
  );
}

export function ProgressCircleCustomSvg() {
  return (
    <View className="flex-row items-end gap-6">
      <ProgressCircle accessibilityLabel="Thin circle" value={60}>
        <ProgressCircle.Track webProps={{ strokeWidth: 2, viewBox: '0 0 36 36' }}>
          <ProgressCircle.TrackCircle
            nativeProps={{ strokeWidth: 2 }}
            webProps={{ cx: 18, cy: 18, r: 17, strokeWidth: 2 }}
          />
          <ProgressCircle.FillCircle
            nativeProps={{ strokeWidth: 2 }}
            webProps={{ cx: 18, cy: 18, r: 17, strokeWidth: 2 }}
          />
        </ProgressCircle.Track>
      </ProgressCircle>
      <Circle label="Default circle" value={60} />
      <ProgressCircle accessibilityLabel="Thick circle" value={60}>
        <ProgressCircle.Track webProps={{ strokeWidth: 6, viewBox: '0 0 36 36' }}>
          <ProgressCircle.TrackCircle
            nativeProps={{ strokeWidth: 6 }}
            webProps={{ cx: 18, cy: 18, r: 15, strokeWidth: 6 }}
          />
          <ProgressCircle.FillCircle
            nativeProps={{ strokeWidth: 6 }}
            webProps={{ cx: 18, cy: 18, r: 15, strokeWidth: 6 }}
          />
        </ProgressCircle.Track>
      </ProgressCircle>
    </View>
  );
}

export function ProgressCircleCustomStyles() {
  return (
    <ProgressCircle
      accessibilityLabel="Sync progress"
      className="size-14 self-center text-neutral-700 dark:text-neutral-300"
      value={68}>
      <ProgressCircle.Track className="size-14">
        <ProgressCircle.TrackCircle className="stroke-neutral-200 dark:stroke-neutral-800" />
        <ProgressCircle.FillCircle
          className="stroke-neutral-700 dark:stroke-neutral-300"
          webProps={{ strokeLinecap: 'round' }}
        />
      </ProgressCircle.Track>
    </ProgressCircle>
  );
}

export const progressCircleDemos = {
  'progress-circle-basic': ProgressCircleBasic,
  'progress-circle-sizes': ProgressCircleSizes,
  'progress-circle-colors': ProgressCircleColors,
  'progress-circle-indeterminate': ProgressCircleIndeterminate,
  'progress-circle-with-label': ProgressCircleWithLabel,
  'progress-circle-custom-svg': ProgressCircleCustomSvg,
  'progress-circle-custom-styles': ProgressCircleCustomStyles,
};

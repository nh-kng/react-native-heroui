/** Source for previews in progress-circle.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const progressCircleCode: Partial<Record<string, string>> = {
  'progress-circle-basic': `import { ProgressCircle } from '@nh-kng/react-native-heroui';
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
}`,
  'progress-circle-sizes': `import { ProgressCircle } from '@nh-kng/react-native-heroui';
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

export function ProgressCircleSizes() {
  return (
    <View className="flex-row items-center gap-6">
      <Circle label="Loading" size="sm" value={40} />
      <Circle label="Loading" size="md" value={60} />
      <Circle label="Loading" size="lg" value={80} />
    </View>
  );
}`,
  'progress-circle-colors': `import { ProgressCircle } from '@nh-kng/react-native-heroui';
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
}`,
  'progress-circle-indeterminate': `import { ProgressCircle } from '@nh-kng/react-native-heroui';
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

export function ProgressCircleIndeterminate() {
  return (
    <View className="self-center">
      <Circle isIndeterminate label="Loading" />
    </View>
  );
}`,
  'progress-circle-with-label': `import { Label, ProgressCircle } from '@nh-kng/react-native-heroui';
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

export function ProgressCircleWithLabel() {
  return (
    <View className="flex-row items-center gap-3">
      <Circle label="Loading" value={75} />
      <Label>75% Complete</Label>
    </View>
  );
}`,
  'progress-circle-custom-svg': `import { ProgressCircle } from '@nh-kng/react-native-heroui';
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
}`,
  'progress-circle-custom-styles': `import { ProgressCircle } from '@nh-kng/react-native-heroui';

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
}`,
};

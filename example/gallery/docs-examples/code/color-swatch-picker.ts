/** Source for previews in color-swatch-picker.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const colorSwatchPickerCode: Partial<Record<string, string>> = {
  'color-swatch-picker-basic': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerBasic() {
  return (
    <ColorSwatchPicker>
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={color} color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
  'color-swatch-picker-variants': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerVariants() {
  return (
    <View className="gap-6">
      <View className="gap-2">
        <Text className="text-sm text-muted">Circle (default)</Text>
        <ColorSwatchPicker variant="circle">
          {colors.map((color) => (
            <ColorSwatchPicker.Item key={color} color={color}>
              <ColorSwatchPicker.Swatch />
              <ColorSwatchPicker.Indicator />
            </ColorSwatchPicker.Item>
          ))}
        </ColorSwatchPicker>
      </View>
      <View className="gap-2">
        <Text className="text-sm text-muted">Square</Text>
        <ColorSwatchPicker variant="square">
          {colors.map((color) => (
            <ColorSwatchPicker.Item key={color} color={color}>
              <ColorSwatchPicker.Swatch />
              <ColorSwatchPicker.Indicator />
            </ColorSwatchPicker.Item>
          ))}
        </ColorSwatchPicker>
      </View>
    </View>
  );
}`,
  'color-swatch-picker-sizes': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export function ColorSwatchPickerSizes() {
  return (
    <View className="w-full gap-6">
      {sizes.map((size) => (
        <View key={size} className="flex-row items-center gap-3">
          <Text className="w-6 text-sm text-muted">{size}</Text>
          <ColorSwatchPicker className="shrink" size={size}>
            {colors.map((color) => (
              <ColorSwatchPicker.Item key={color} color={color}>
                <ColorSwatchPicker.Swatch />
                <ColorSwatchPicker.Indicator />
              </ColorSwatchPicker.Item>
            ))}
          </ColorSwatchPicker>
        </View>
      ))}
    </View>
  );
}`,
  'color-swatch-picker-disabled': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerDisabled() {
  return (
    <ColorSwatchPicker>
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={color} isDisabled color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
  'color-swatch-picker-stack-layout': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerStackLayout() {
  return (
    <ColorSwatchPicker layout="stack">
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={color} color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
  'color-swatch-picker-default-value': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerDefaultValue() {
  return (
    <ColorSwatchPicker defaultValue="#8B5CF6">
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={color} color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
  'color-swatch-picker-controlled': `import { ColorSwatchPicker, formatColor, parseColor } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerControlled() {
  const [value, setValue] = useState(parseColor('#F43F5E'));
  return (
    <View className="gap-4">
      <ColorSwatchPicker value={value} onValueChange={setValue}>
        {colors.map((color) => (
          <ColorSwatchPicker.Item key={color} color={color}>
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator />
          </ColorSwatchPicker.Item>
        ))}
      </ColorSwatchPicker>
      <Text className="text-sm text-muted">
        Selected: <Text className="font-medium">{formatColor(value, 'hex')}</Text>
      </Text>
    </View>
  );
}`,
  'color-swatch-picker-custom-indicator': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerCustomIndicator() {
  return (
    <ColorSwatchPicker>
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={color} color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator>
            <Text className="text-xs text-white">♥</Text>
          </ColorSwatchPicker.Indicator>
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
  'color-swatch-picker-custom-styles': `import { ColorSwatchPicker } from '@nh-kng/react-native-heroui';

const colors = ['#F43F5E', '#D946EF', '#8B5CF6', '#3B82F6', '#06B6D4', '#10B981', '#84CC16'];

export function ColorSwatchPickerCustomStyles() {
  return (
    <ColorSwatchPicker
      className="rounded-2xl border border-border/80 bg-surface p-4 shadow-sm"
      defaultValue="#8B5CF6"
      variant="square">
      {colors.map((color) => (
        <ColorSwatchPicker.Item key={\`custom-styles-\${color}\`} color={color}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}`,
};

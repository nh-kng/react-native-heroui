/** Source for previews in color-picker.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const colorPickerCode: Partial<Record<string, string>> = {
  'color-picker-basic': `import {
  ColorArea,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
} from '@nh-kng/react-native-heroui';

export function ColorPickerBasic() {
  return (
    <ColorPicker defaultValue="#0485F7">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>Pick a color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Content>
        <ColorArea
          accessibilityLabel="Color area"
          className="max-w-full"
          colorSpace="hsb"
          xChannel="saturation"
          yChannel="brightness">
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel="hue" className="gap-1 px-1" colorSpace="hsb">
          <Label>Hue</Label>
          <ColorSlider.Output className="text-muted" />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker.Content>
    </ColorPicker>
  );
}`,
  'color-picker-controlled': `import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  formatColor,
  Label,
  parseColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const colorPresets = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#f43f5e',
];

export function ColorPickerControlled() {
  const [color, setColor] = useState(parseColor('#325578'));
  const shuffleColor = () => {
    const randomHue = Math.floor(Math.random() * 360);
    const randomSaturation = 50 + Math.floor(Math.random() * 50);
    const randomLightness = 40 + Math.floor(Math.random() * 30);
    setColor(parseColor(\`hsl(\${randomHue}, \${randomSaturation}%, \${randomLightness}%)\`));
  };
  return (
    <View className="gap-4">
      <ColorPicker value={color} onValueChange={setColor}>
        <ColorPicker.Trigger>
          <ColorSwatch size="lg" />
          <Label>Pick a color</Label>
        </ColorPicker.Trigger>
        <ColorPicker.Content className="gap-2">
          <ColorSwatchPicker
            accessibilityLabel="Color presets"
            className="justify-center pt-2"
            size="xs">
            {colorPresets.map((preset) => (
              <ColorSwatchPicker.Item key={preset} color={preset}>
                <ColorSwatchPicker.Swatch />
              </ColorSwatchPicker.Item>
            ))}
          </ColorSwatchPicker>
          <ColorArea
            accessibilityLabel="Color area"
            className="max-w-full"
            colorSpace="hsb"
            xChannel="saturation"
            yChannel="brightness">
            <ColorArea.Thumb />
          </ColorArea>
          <View className="flex-row items-center gap-2 px-1">
            <ColorSlider
              accessibilityLabel="Hue slider"
              channel="hue"
              className="flex-1"
              colorSpace="hsb">
              <ColorSlider.Track>
                <ColorSlider.Thumb />
              </ColorSlider.Track>
            </ColorSlider>
            <Button
              isIconOnly
              size="sm"
              variant="tertiary"
              onPress={shuffleColor}
              webProps={{ 'aria-label': 'Shuffle color' }}
              nativeProps={{ accessibilityLabel: 'Shuffle color' }}>
              <Text className="text-sm text-foreground">⤨</Text>
            </Button>
          </View>
          <ColorField accessibilityLabel="Color field" variant="secondary">
            <ColorField.Group>
              <ColorField.Prefix>
                <ColorSwatch size="xs" />
              </ColorField.Prefix>
              <ColorField.Input />
            </ColorField.Group>
          </ColorField>
        </ColorPicker.Content>
      </ColorPicker>
      <Text className="w-60 text-sm text-muted">
        Selected: <Text className="font-medium">{formatColor(color, 'hex')}</Text>
      </Text>
    </View>
  );
}`,
  'color-picker-with-swatches': `import {
  ColorArea,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  Label,
} from '@nh-kng/react-native-heroui';

const colorPresets = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#f43f5e',
];

export function ColorPickerWithSwatches() {
  return (
    <ColorPicker defaultValue="#F43F5E">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>Brand Color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Content>
        <ColorArea
          accessibilityLabel="Color area"
          className="max-w-full"
          colorSpace="hsb"
          xChannel="saturation"
          yChannel="brightness">
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider
          accessibilityLabel="Hue slider"
          channel="hue"
          className="gap-1 px-1"
          colorSpace="hsb">
          <Label>Hue</Label>
          <ColorSlider.Output className="text-muted" />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
        <ColorSwatchPicker
          accessibilityLabel="Color presets"
          className="justify-center px-1"
          size="xs">
          {colorPresets.map((preset) => (
            <ColorSwatchPicker.Item key={preset} color={preset}>
              <ColorSwatchPicker.Swatch />
            </ColorSwatchPicker.Item>
          ))}
        </ColorSwatchPicker>
      </ColorPicker.Content>
    </ColorPicker>
  );
}`,
  'color-picker-with-fields': `import {
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
  Select,
  type ColorChannel,
  type ColorSpace,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const colorSpaceOptions = [
  { value: 'hsb', label: 'HSB' },
  { value: 'hsl', label: 'HSL' },
  { value: 'rgb', label: 'RGB' },
] as const;

function toColorSpace(value: string | undefined): ColorSpace | undefined {
  return colorSpaceOptions.find((option) => option.value === value)?.value;
}

function ColorSpaceSelect({
  value,
  onValueChange,
}: {
  value: ColorSpace;
  onValueChange: (space: ColorSpace) => void;
}) {
  return (
    <Select
      items={colorSpaceOptions}
      value={value}
      onValueChange={(next) => {
        const space = toColorSpace(next);
        if (space) onValueChange(space);
      }}
      webProps={{ 'aria-label': 'Color space', variant: 'secondary' }}
      nativeProps={{ accessibilityLabel: 'Color space' }}>
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        {colorSpaceOptions.map((option) => (
          <Select.Item key={option.value} label={option.label} value={option.value} />
        ))}
      </Select.Content>
    </Select>
  );
}

const fieldChannelsBySpace: Record<ColorSpace, readonly ColorChannel[]> = {
  hsb: ['hue', 'saturation', 'brightness'],
  hsl: ['hue', 'saturation', 'lightness'],
  rgb: ['red', 'green', 'blue'],
};

export function ColorPickerWithFields() {
  const [colorSpace, setColorSpace] = useState<ColorSpace>('hsl');
  return (
    <ColorPicker defaultValue="hsla(220, 90%, 50%, 0.8)">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>Pick a color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Content className="max-w-62 gap-2">
        <ColorArea
          accessibilityLabel="Color area"
          className="max-w-full"
          colorSpace="hsb"
          xChannel="saturation"
          yChannel="brightness">
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel="hue" className="gap-1 px-1" colorSpace="hsb">
          <Label>Hue</Label>
          <ColorSlider.Output className="text-muted" />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
        <ColorSpaceSelect value={colorSpace} onValueChange={setColorSpace} />
        <View className="w-full flex-row items-center gap-2">
          {fieldChannelsBySpace[colorSpace].map((channel) => (
            <ColorField
              key={channel}
              accessibilityLabel={channel}
              channel={channel}
              className="min-w-0 flex-1"
              colorSpace={colorSpace}
              variant="secondary">
              <ColorField.Group>
                <ColorField.Input className="web:w-full web:min-w-0" />
              </ColorField.Group>
            </ColorField>
          ))}
        </View>
      </ColorPicker.Content>
    </ColorPicker>
  );
}`,
  'color-picker-with-sliders': `import {
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
  Select,
  type ColorChannel,
  type ColorSpace,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const colorSpaceOptions = [
  { value: 'hsb', label: 'HSB' },
  { value: 'hsl', label: 'HSL' },
  { value: 'rgb', label: 'RGB' },
] as const;

function toColorSpace(value: string | undefined): ColorSpace | undefined {
  return colorSpaceOptions.find((option) => option.value === value)?.value;
}

function ColorSpaceSelect({
  value,
  onValueChange,
}: {
  value: ColorSpace;
  onValueChange: (space: ColorSpace) => void;
}) {
  return (
    <Select
      items={colorSpaceOptions}
      value={value}
      onValueChange={(next) => {
        const space = toColorSpace(next);
        if (space) onValueChange(space);
      }}
      webProps={{ 'aria-label': 'Color space', variant: 'secondary' }}
      nativeProps={{ accessibilityLabel: 'Color space' }}>
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        {colorSpaceOptions.map((option) => (
          <Select.Item key={option.value} label={option.label} value={option.value} />
        ))}
      </Select.Content>
    </Select>
  );
}

const sliderChannelsBySpace: Record<ColorSpace, readonly ColorChannel[]> = {
  hsb: ['hue', 'saturation', 'brightness', 'alpha'],
  hsl: ['hue', 'saturation', 'lightness', 'alpha'],
  rgb: ['red', 'green', 'blue', 'alpha'],
};

export function ColorPickerWithSliders() {
  const [colorSpace, setColorSpace] = useState<ColorSpace>('hsl');
  return (
    <ColorPicker defaultValue="hsl(219, 58%, 93%)">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>Pick a color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Content className="max-w-62 gap-2 px-2 py-3">
        <ColorSpaceSelect value={colorSpace} onValueChange={setColorSpace} />
        <View className="gap-2">
          {sliderChannelsBySpace[colorSpace].map((channel) => (
            <ColorSlider
              key={channel}
              accessibilityLabel={channel}
              channel={channel}
              className="gap-1 px-1"
              colorSpace={colorSpace}>
              <Label className="capitalize">{channel}</Label>
              <ColorSlider.Output className="text-muted" />
              <ColorSlider.Track>
                <ColorSlider.Thumb />
              </ColorSlider.Track>
            </ColorSlider>
          ))}
        </View>
      </ColorPicker.Content>
    </ColorPicker>
  );
}`,
  'color-picker-custom-styles': `import {
  ColorArea,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
} from '@nh-kng/react-native-heroui';

export function ColorPickerCustomStyles() {
  return (
    <ColorPicker defaultValue="#0485F7">
      <ColorPicker.Trigger className="rounded-xl bg-default-soft px-3 py-2">
        <ColorSwatch size="lg" />
        <Label className="font-medium text-foreground">Theme color</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Content className="bg-surface">
        <ColorArea
          accessibilityLabel="Color area"
          className="max-w-full"
          colorSpace="hsb"
          xChannel="saturation"
          yChannel="brightness">
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel="hue" className="gap-1 px-1" colorSpace="hsb">
          <Label>Hue</Label>
          <ColorSlider.Output className="text-muted" />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker.Content>
    </ColorPicker>
  );
}`,
};

/** Source for previews in color-slider.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const colorSliderCode: Partial<Record<string, string>> = {
  'color-slider-basic': `import { ColorSlider, Label } from '@nh-kng/react-native-heroui';

export function ColorSliderBasic() {
  return (
    <ColorSlider channel="hue" className="w-full max-w-xs" defaultValue="hsl(0, 100%, 50%)">
      <Label>Hue</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  );
}`,
  'color-slider-disabled': `import { ColorSlider, Label } from '@nh-kng/react-native-heroui';

export function ColorSliderDisabled() {
  return (
    <ColorSlider
      isDisabled
      channel="hue"
      className="w-full max-w-xs"
      defaultValue="hsl(200, 100%, 50%)">
      <Label>Hue</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  );
}`,
  'color-slider-vertical': `import { ColorSlider } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ColorSliderVertical() {
  return (
    <View className="h-48 flex-row gap-4">
      <ColorSlider
        accessibilityLabel="Hue"
        channel="hue"
        defaultValue="hsl(0, 100%, 50%)"
        orientation="vertical">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider
        accessibilityLabel="Saturation"
        channel="saturation"
        colorSpace="hsl"
        defaultValue="hsl(0, 100%, 50%)"
        orientation="vertical">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider
        accessibilityLabel="Lightness"
        channel="lightness"
        defaultValue="hsl(0, 100%, 50%)"
        orientation="vertical">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </View>
  );
}`,
  'color-slider-controlled': `import {
  ColorSlider,
  ColorSwatch,
  formatColor,
  Label,
  parseColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ColorSliderControlled() {
  const [color, setColor] = useState(parseColor('hsl(200, 100%, 50%)'));
  return (
    <View className="w-full max-w-xs gap-4">
      <ColorSlider channel="hue" value={color} onValueChange={setColor}>
        <Label>Hue</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <View className="flex-row items-center gap-2">
        <ColorSwatch color={color} size="sm" />
        <Text className="text-sm text-muted">
          Current color: <Text className="font-mono">{formatColor(color, 'hsl')}</Text>
        </Text>
      </View>
    </View>
  );
}`,
  'color-slider-channels': `import {
  ColorSlider,
  ColorSwatch,
  formatColor,
  Label,
  parseColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ColorSliderChannels() {
  const [color, setColor] = useState(parseColor('hsl(0, 100%, 50%)'));
  return (
    <View className="w-full max-w-xs gap-4">
      <ColorSlider channel="hue" value={color} onValueChange={setColor}>
        <Label>Hue</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider channel="saturation" colorSpace="hsl" value={color} onValueChange={setColor}>
        <Label>Saturation</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider channel="lightness" value={color} onValueChange={setColor}>
        <Label>Lightness</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <View className="flex-row items-center gap-2">
        <ColorSwatch color={color} size="sm" />
        <Text className="text-sm text-muted">
          Current color: <Text className="font-mono">{formatColor(color, 'hsl')}</Text>
        </Text>
      </View>
    </View>
  );
}`,
  'color-slider-alpha-channel': `import { ColorSlider, Label } from '@nh-kng/react-native-heroui';

export function ColorSliderAlphaChannel() {
  return (
    <ColorSlider channel="alpha" className="w-full max-w-xs" defaultValue="hsla(0, 100%, 50%, 0.5)">
      <Label>Alpha</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  );
}`,
  'color-slider-rgb-channels': `import {
  ColorSlider,
  ColorSwatch,
  formatColor,
  Label,
  parseColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ColorSliderRgbChannels() {
  const [color, setColor] = useState(parseColor('rgb(255, 100, 50)'));
  return (
    <View className="w-full max-w-xs gap-4">
      <ColorSlider channel="red" value={color} onValueChange={setColor}>
        <Label>Red</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider channel="green" value={color} onValueChange={setColor}>
        <Label>Green</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSlider channel="blue" value={color} onValueChange={setColor}>
        <Label>Blue</Label>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <View className="flex-row items-center gap-2">
        <ColorSwatch color={color} size="sm" />
        <Text className="text-sm text-muted">
          Current color: <Text className="font-mono">{formatColor(color, 'rgb')}</Text>
        </Text>
      </View>
    </View>
  );
}`,
  'color-slider-custom-styles': `import { ColorSlider, Label } from '@nh-kng/react-native-heroui';

export function ColorSliderCustomStyles() {
  return (
    <ColorSlider channel="hue" className="w-full max-w-sm" defaultValue="hsl(220, 70%, 50%)">
      <Label className="font-medium text-foreground">Hue</Label>
      <ColorSlider.Output className="text-muted tabular-nums" />
      <ColorSlider.Track className="h-4 rounded-none">
        <ColorSlider.Thumb className="size-4 rounded-sm border-2 border-background shadow-md" />
      </ColorSlider.Track>
    </ColorSlider>
  );
}`,
};

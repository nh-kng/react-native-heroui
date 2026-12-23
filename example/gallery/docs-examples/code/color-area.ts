/** Source for previews in color-area.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const colorAreaCode: Partial<Record<string, string>> = {
  'color-area-basic': `import { ColorArea } from '@nh-kng/react-native-heroui';

export function ColorAreaBasic() {
  return (
    <ColorArea accessibilityLabel="Color" defaultValue="rgb(116, 52, 255)">
      <ColorArea.Thumb />
    </ColorArea>
  );
}`,
  'color-area-with-dots': `import { ColorArea } from '@nh-kng/react-native-heroui';

export function ColorAreaWithDots() {
  return (
    <ColorArea showDots accessibilityLabel="Color" defaultValue="hsl(200, 100%, 50%)">
      <ColorArea.Thumb />
    </ColorArea>
  );
}`,
  'color-area-space-and-channels': `import {
  ColorArea,
  formatColor,
  Label,
  parseColor,
  Select,
  Typography,
  type ColorSpace,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

type AreaChannel = 'hue' | 'saturation' | 'brightness' | 'lightness' | 'red' | 'green' | 'blue';

const colorSpaces = [
  { value: 'rgb', label: 'RGB' },
  { value: 'hsl', label: 'HSL' },
  { value: 'hsb', label: 'HSB' },
] as const;

const channelsBySpace: Record<ColorSpace, readonly { value: AreaChannel; label: string }[]> = {
  hsb: [
    { value: 'hue', label: 'Hue' },
    { value: 'saturation', label: 'Saturation' },
    { value: 'brightness', label: 'Brightness' },
  ],
  hsl: [
    { value: 'hue', label: 'Hue' },
    { value: 'saturation', label: 'Saturation' },
    { value: 'lightness', label: 'Lightness' },
  ],
  rgb: [
    { value: 'red', label: 'Red' },
    { value: 'green', label: 'Green' },
    { value: 'blue', label: 'Blue' },
  ],
};

const defaultAxes: Record<ColorSpace, readonly [AreaChannel, AreaChannel]> = {
  hsb: ['saturation', 'brightness'],
  hsl: ['saturation', 'lightness'],
  rgb: ['blue', 'green'],
};

export function ColorAreaSpaceAndChannels() {
  const [colorSpace, setColorSpace] = useState<ColorSpace>('hsb');
  const [color, setColor] = useState(() => parseColor('hsb(219, 58%, 93%)'));
  const [xChannel, setXChannel] = useState<AreaChannel>('saturation');
  const [yChannel, setYChannel] = useState<AreaChannel>('brightness');
  const channels = channelsBySpace[colorSpace];
  const xChannelOptions = channels.filter((channel) => channel.value !== yChannel);
  const yChannelOptions = channels.filter((channel) => channel.value !== xChannel);
  const changeSpace = (next: string | undefined) => {
    const space = colorSpaces.find((option) => option.value === next)?.value;
    if (!space) return;
    setColorSpace(space);
    setXChannel(defaultAxes[space][0]);
    setYChannel(defaultAxes[space][1]);
  };
  const pickChannel = (next: string | undefined, setChannel: (channel: AreaChannel) => void) => {
    const channel = channels.find((option) => option.value === next)?.value;
    if (channel) setChannel(channel);
  };
  return (
    <View className="items-center gap-6">
      <View className="flex-row flex-wrap gap-4">
        <Select
          className="w-32 gap-1"
          items={colorSpaces}
          value={colorSpace}
          onValueChange={changeSpace}>
          <Label>Color Space</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {colorSpaces.map((space) => (
              <Select.Item key={space.value} label={space.label} value={space.value} />
            ))}
          </Select.Content>
        </Select>
        <Select
          className="w-40 gap-1"
          items={xChannelOptions}
          value={xChannel}
          onValueChange={(next) => pickChannel(next, setXChannel)}>
          <Label>X Axis</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {xChannelOptions.map((channel) => (
              <Select.Item key={channel.value} label={channel.label} value={channel.value} />
            ))}
          </Select.Content>
        </Select>
        <Select
          className="w-40 gap-1"
          items={yChannelOptions}
          value={yChannel}
          onValueChange={(next) => pickChannel(next, setYChannel)}>
          <Label>Y Axis</Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {yChannelOptions.map((channel) => (
              <Select.Item key={channel.value} label={channel.label} value={channel.value} />
            ))}
          </Select.Content>
        </Select>
      </View>
      <ColorArea
        accessibilityLabel="Color"
        colorSpace={colorSpace}
        value={color}
        xChannel={xChannel}
        yChannel={yChannel}
        onValueChange={setColor}>
        <ColorArea.Thumb />
      </ColorArea>
      <View className="flex-row items-center gap-3">
        <View
          className="size-8 rounded-md border border-default"
          style={{ backgroundColor: formatColor(color, 'rgba') }}
        />
        <Typography.Code>{formatColor(color, colorSpace)}</Typography.Code>
      </View>
    </View>
  );
}`,
  'color-area-disabled': `import { ColorArea } from '@nh-kng/react-native-heroui';

export function ColorAreaDisabled() {
  return (
    <ColorArea isDisabled accessibilityLabel="Color" defaultValue="hsl(200, 100%, 50%)">
      <ColorArea.Thumb />
    </ColorArea>
  );
}`,
  'color-area-controlled': `import {
  ColorArea,
  ColorSwatch,
  formatColor,
  parseColor,
  type HsbaColor,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ColorAreaControlled() {
  const [color, setColor] = useState<HsbaColor>(parseColor('#9B80FF'));
  return (
    <View className="gap-4">
      <ColorArea
        accessibilityLabel="Color"
        colorSpace="rgb"
        value={color}
        xChannel="red"
        yChannel="green"
        onValueChange={setColor}>
        <ColorArea.Thumb />
      </ColorArea>
      <View className="w-[300px] max-w-full flex-row items-center gap-3">
        <ColorSwatch color={color} size="md" />
        <Text className="text-sm text-muted">
          Current color: <Text className="font-medium">{formatColor(color, 'hex')}</Text>
        </Text>
      </View>
    </View>
  );
}`,
  'color-area-custom-styles': `import { ColorArea } from '@nh-kng/react-native-heroui';

export function ColorAreaCustomStyles() {
  return (
    <ColorArea
      accessibilityLabel="Color"
      className="size-44 rounded-3xl"
      defaultValue="rgb(116, 52, 255)">
      <ColorArea.Thumb className="size-5 rounded-full border-4 border-white" />
    </ColorArea>
  );
}`,
};

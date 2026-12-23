import { ColorSwatch } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';
import { Text } from '../text';

export function ColorSwatchBasic() {
  return (
    <View className="flex-row items-center gap-3">
      <ColorSwatch accessibilityLabel="Blue" color="#0485F7" />
      <ColorSwatch accessibilityLabel="Red" color="#EF4444" />
      <ColorSwatch accessibilityLabel="Amber" color="#F59E0B" />
      <ColorSwatch accessibilityLabel="Green" color="#10B981" />
      <ColorSwatch accessibilityLabel="Fuchsia" color="#D946EF" />
    </View>
  );
}

export function ColorSwatchSizes() {
  return (
    <View className="flex-row items-center gap-3">
      <ColorSwatch color="#0485F7" size="xs" />
      <ColorSwatch color="#EF4444" size="sm" />
      <ColorSwatch color="#F59E0B" size="md" />
      <ColorSwatch color="#10B981" size="lg" />
      <ColorSwatch color="#D946EF" size="xl" />
    </View>
  );
}

export function ColorSwatchShapes() {
  return (
    <View className="flex-row items-center gap-3">
      <ColorSwatch color="#0485F7" shape="circle" />
      <ColorSwatch color="#0485F7" shape="square" />
    </View>
  );
}

export function ColorSwatchTransparency() {
  return (
    <View className="flex-row items-center gap-3">
      <ColorSwatch accessibilityLabel="100% opacity" color="rgba(4, 133, 247, 1)" />
      <ColorSwatch accessibilityLabel="75% opacity" color="rgba(4, 133, 247, 0.75)" />
      <ColorSwatch accessibilityLabel="50% opacity" color="rgba(4, 133, 247, 0.5)" />
      <ColorSwatch accessibilityLabel="25% opacity" color="rgba(4, 133, 247, 0.25)" />
      <ColorSwatch accessibilityLabel="0% opacity" color="rgba(4, 133, 247, 0)" />
    </View>
  );
}

export function ColorSwatchAccessibility() {
  return (
    <View className="flex-row items-center gap-3">
      <ColorSwatch
        accessibilityLabel="Primary brand color"
        color="#0485F7"
        webProps={{ colorName: 'Ocean Blue' }}
      />
      <ColorSwatch
        accessibilityLabel="Error state color"
        color="#EF4444"
        webProps={{ colorName: 'Coral Red' }}
      />
      <ColorSwatch
        accessibilityLabel="Warning color"
        color="#F59E0B"
        webProps={{ colorName: 'Sunset Orange' }}
      />
    </View>
  );
}

const swatchColors = ['#0485F7', '#EF4444', '#F59E0B', '#10B981', '#D946EF'];

export function ColorSwatchCustomStyles() {
  return (
    <View className="gap-8">
      <View className="gap-2">
        <Text className="text-sm text-muted">Glow Effect</Text>
        <View className="flex-row items-center gap-4">
          {swatchColors.map((color) => (
            <ColorSwatch
              key={color}
              color={color}
              size="xl"
              webProps={{ style: { boxShadow: `0 0 20px 2px ${color}` } }}
              nativeProps={{ style: { boxShadow: `0 0 20px 2px ${color}` } }}
            />
          ))}
        </View>
      </View>
      <View className="gap-2">
        <Text className="text-sm text-muted">Gradient</Text>
        <View className="flex-row items-center gap-4">
          {swatchColors.map((color) => (
            <ColorSwatch
              key={color}
              color={color}
              size="xl"
              webProps={{ style: { background: `linear-gradient(135deg, ${color}, white)` } }}
              nativeProps={{
                style: { experimental_backgroundImage: `linear-gradient(135deg, ${color}, white)` },
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

export const colorSwatchDemos = {
  'color-swatch-basic': ColorSwatchBasic,
  'color-swatch-sizes': ColorSwatchSizes,
  'color-swatch-shapes': ColorSwatchShapes,
  'color-swatch-transparency': ColorSwatchTransparency,
  'color-swatch-accessibility': ColorSwatchAccessibility,
  'color-swatch-custom-styles': ColorSwatchCustomStyles,
};

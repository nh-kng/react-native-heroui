/** Source for previews in toggle-button.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const toggleButtonCode: Partial<Record<string, string>> = {
  'toggle-button-basic': `import { ToggleButton } from '@nh-kng/react-native-heroui';

export function ToggleButtonBasic() {
  return (
    <ToggleButton className="self-center">
      <ToggleButton.Label>♡</ToggleButton.Label>
      <ToggleButton.Label>Like</ToggleButton.Label>
    </ToggleButton>
  );
}`,
  'toggle-button-variants': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ToggleButtonVariants() {
  return (
    <View className="flex-row items-center gap-3">
      <ToggleButton>
        <ToggleButton.Label>♡</ToggleButton.Label>
        <ToggleButton.Label>Default</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton variant="ghost">
        <ToggleButton.Label>♡</ToggleButton.Label>
        <ToggleButton.Label>Ghost</ToggleButton.Label>
      </ToggleButton>
    </View>
  );
}`,
  'toggle-button-icon-only': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ToggleButtonIconOnly() {
  return (
    <View className="flex-row items-center gap-3">
      <ToggleButton isIconOnly accessibilityLabel="Like">
        <ToggleButton.Label>♡</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton isIconOnly accessibilityLabel="Bookmark" variant="ghost">
        <ToggleButton.Label>🔖</ToggleButton.Label>
      </ToggleButton>
    </View>
  );
}`,
  'toggle-button-sizes': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ToggleButtonSizes() {
  return (
    <View className="gap-6">
      <View className="flex-row items-center gap-3">
        {(
          [
            ['sm', 'Small'],
            ['md', 'Medium'],
            ['lg', 'Large'],
          ] as const
        ).map(([size, label]) => (
          <ToggleButton key={size} size={size}>
            <ToggleButton.Label>♡</ToggleButton.Label>
            <ToggleButton.Label>{label}</ToggleButton.Label>
          </ToggleButton>
        ))}
      </View>
      <View className="flex-row items-center gap-3">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <ToggleButton key={size} isIconOnly accessibilityLabel="Like" size={size}>
            <ToggleButton.Label>♡</ToggleButton.Label>
          </ToggleButton>
        ))}
      </View>
    </View>
  );
}`,
  'toggle-button-disabled': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function ToggleButtonDisabled() {
  return (
    <View className="flex-row items-center gap-3">
      <ToggleButton isDisabled>
        <ToggleButton.Label>♡</ToggleButton.Label>
        <ToggleButton.Label>Like</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton defaultSelected isDisabled>
        <ToggleButton.Label>♥</ToggleButton.Label>
        <ToggleButton.Label>Like</ToggleButton.Label>
      </ToggleButton>
    </View>
  );
}`,
  'toggle-button-controlled': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function ToggleButtonControlled() {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <View className="gap-4">
      <ToggleButton isSelected={isSelected} onSelectedChange={setIsSelected}>
        {({ isSelected: selected }) => (
          <>
            <ToggleButton.Label>{selected ? '♥' : '♡'}</ToggleButton.Label>
            <ToggleButton.Label>{selected ? 'Liked' : 'Like'}</ToggleButton.Label>
          </>
        )}
      </ToggleButton>
      <Text className="text-sm text-muted">
        {'Status: '}
        <Text className="font-medium">{isSelected ? 'Selected' : 'Not selected'}</Text>
      </Text>
    </View>
  );
}`,
  'toggle-button-custom-styles': `import { ToggleButton } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function ToggleButtonCustomStyles() {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <ToggleButton
      className={\`gap-2 self-center rounded-full border px-4 shadow-sm \${
        isSelected ? 'border-accent/30 bg-accent/10' : 'border-border/80 bg-surface'
      }\`}
      isSelected={isSelected}
      onSelectedChange={setIsSelected}>
      <ToggleButton.Label className={isSelected ? 'text-accent' : 'text-foreground'}>
        {isSelected ? '♥' : '♡'}
      </ToggleButton.Label>
      <ToggleButton.Label className={isSelected ? 'text-accent' : 'text-foreground'}>
        Save article
      </ToggleButton.Label>
    </ToggleButton>
  );
}`,
};

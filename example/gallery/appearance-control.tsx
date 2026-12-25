import { useState } from 'react';
import { View } from 'react-native';

import { IconSegments } from './icon-segments';
import { DisplayIcon } from './icons';
import type { ThemeControlsProps } from './navigation';

export const schemeLabels = { system: 'System', light: 'Light', dark: 'Dark' } as const;

const schemes = [
  { value: 'system', label: schemeLabels.system, icon: DisplayIcon },
  { value: 'light', label: schemeLabels.light, icon: 'sun' },
  { value: 'dark', label: schemeLabels.dark, icon: 'moon' },
] as const;

/** Narrowest track that fits an icon and label in each segment at the native text size. */
const labelBreakpoint = 300;

export function AppearanceControl({
  colorScheme,
  onColorSchemeChange,
  className,
}: ThemeControlsProps & { className?: string }) {
  const [width, setWidth] = useState(0);

  return (
    <View className={className} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <IconSegments
        className="w-full"
        itemClassName="flex-1 px-2"
        label="Appearance"
        segments={schemes}
        value={colorScheme}
        onValueChange={onColorSchemeChange}
        hasLabels={width >= labelBreakpoint}
      />
    </View>
  );
}

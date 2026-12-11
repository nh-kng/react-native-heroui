import { SegmentedControl } from '@nh-kng/react-native-heroui';

import type { ThemeControlsProps } from './navigation';

const schemes = ['system', 'light', 'dark'] as const;

export function AppearanceControl({
  colorScheme,
  onColorSchemeChange,
  className,
}: ThemeControlsProps & { className?: string }) {
  return (
    <SegmentedControl
      className={className}
      value={colorScheme}
      onValueChange={(scheme) => {
        const match = schemes.find((item) => item === scheme);
        if (match) onColorSchemeChange(match);
      }}
      webProps={{ 'aria-label': 'Appearance' }}
      nativeProps={{ accessibilityLabel: 'Appearance' }}>
      <SegmentedControl.List>
        {schemes.map((scheme) => (
          <SegmentedControl.Item key={scheme} value={scheme} textValue={scheme} className="flex-1 px-2">
            <SegmentedControl.Label>{scheme}</SegmentedControl.Label>
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}

import type { ColorScheme } from '@nh-kng/react-native-heroui';
import { createContext, useContext } from 'react';

export interface ThemeControlsProps {
  colorScheme: ColorScheme;
  onColorSchemeChange: (scheme: ColorScheme) => void;
}

export const GalleryTheme = createContext<ThemeControlsProps>({
  colorScheme: 'system',
  onColorSchemeChange: () => {},
});

export function useGalleryTheme() {
  return useContext(GalleryTheme);
}

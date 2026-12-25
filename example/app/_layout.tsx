import { HeroUIProvider, type ColorScheme } from '@nh-kng/react-native-heroui';
import { Drawer } from 'expo-router/drawer';
import { router, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCSSVariable, useUniwind, withUniwind } from 'uniwind';

import {
  GalleryDrawer,
  GalleryHeader,
  SIDEBAR_BREAKPOINT,
  SIDEBAR_WIDTH,
} from '../gallery/navigation';
import { GalleryTheme } from '../gallery/theme';
import '../global.css';

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function RootLayout() {
  const [colorScheme, setColorScheme] = useState<ColorScheme>('system');
  const theme = useMemo(
    () => ({ colorScheme, onColorSchemeChange: setColorScheme }),
    [colorScheme]
  );

  return (
    <GestureHandlerRootView style={styles.fill}>
      <HeroUIProvider colorScheme={colorScheme} navigate={(href) => router.navigate(href)}>
        <GalleryTheme.Provider value={theme}>
          <GalleryNavigator />
        </GalleryTheme.Provider>
      </HeroUIProvider>
    </GestureHandlerRootView>
  );
}

function GalleryNavigator() {
  const { width } = useWindowDimensions();
  const pathname = usePathname();
  const { theme } = useUniwind();
  const background = useCSSVariable('--color-background');
  const border = useCSSVariable('--color-border');
  const compact = width < SIDEBAR_BREAKPOINT;

  return (
    <StyledSafeAreaView
      className="bg-background"
      edges={['bottom', 'left', 'right']}
      style={styles.fill}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Drawer
        drawerContent={(props) => <GalleryDrawer {...props} />}
        screenOptions={{
          drawerType: compact ? 'front' : 'permanent',
          drawerStyle: {
            width: compact ? Math.min(320, width - 48) : SIDEBAR_WIDTH,
            backgroundColor: 'transparent',
            borderRightColor: typeof border === 'string' ? border : 'transparent',
          },
          sceneStyle: {
            backgroundColor: typeof background === 'string' ? background : 'transparent',
          },
          swipeEnabled: compact && (pathname === '/' || pathname === '/components'),
          header: (props) => <GalleryHeader {...props} />,
        }}>
        <Drawer.Screen name="(pages)" />
      </Drawer>
    </StyledSafeAreaView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });

import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { useCSSVariable } from 'uniwind';

export const unstable_settings = { anchor: 'index' };

export default function PagesLayout() {
  const background = useCSSVariable('--color-background');

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        freezeOnBlur: Platform.OS !== 'web',
        contentStyle: {
          backgroundColor: typeof background === 'string' ? background : 'transparent',
        },
      }}>
      <Stack.Screen name="index" options={{ title: 'Introduction' }} />
      <Stack.Screen name="components" options={{ title: 'All Components' }} />
      <Stack.Screen name="search" options={{ title: 'Search documentation' }} />
    </Stack>
  );
}

import { useEffect } from 'react';
import { Uniwind } from 'uniwind';

import type { HeroUIProviderProps } from './hero-ui-provider.types.js';
import { HeroUINativeProvider } from '../../primitives/native/providers/hero-ui-native/index.js';
import { NavigationContext } from '../shared/navigation-context.js';
import { ToastHost } from '../toast/toast-host.native.js';
export type { ColorScheme, HeroUIProviderProps } from './hero-ui-provider.types.js';

export function HeroUIProvider({
  children,
  colorScheme = 'system',
  navigate,
  nativeProps,
}: HeroUIProviderProps) {
  useEffect(() => {
    const previousTheme = Uniwind.currentTheme;
    const hadAdaptiveThemes = Uniwind.hasAdaptiveThemes;
    Uniwind.setTheme(colorScheme);

    return () => {
      Uniwind.setTheme(hadAdaptiveThemes ? 'system' : previousTheme);
    };
  }, [colorScheme]);

  const toast = nativeProps?.config?.toast;
  const enabled = toast !== false && toast !== 'disabled';
  const content = (
    <HeroUINativeProvider {...nativeProps}>
      {enabled ? <ToastHost>{children}</ToastHost> : children}
    </HeroUINativeProvider>
  );
  return navigate ? <NavigationContext value={navigate}>{content}</NavigationContext> : content;
}

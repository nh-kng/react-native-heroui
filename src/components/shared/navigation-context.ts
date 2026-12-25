import { createContext } from 'react';

/** App-level handler for in-app destinations, supplied by HeroUIProvider on native. */
export const NavigationContext = createContext<((href: string) => void) | undefined>(undefined);

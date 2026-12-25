import { createContext, useContext } from 'react';
import { useResolveClassNames } from 'uniwind';

import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';

/** Label classes of the nearest colored parent. Native icons cannot inherit text color. */
export const IconColorContext = createContext('');

/** Pixel size for icons without their own size, from a parent that scales its icons. */
export const IconSizeContext = createContext<number | undefined>(undefined);

/** Resolves an icon color from its own classes, its parent's label, then the foreground token. */
export function useIconColor(className = '', color?: string): string {
  const own = useResolveClassNames(className).color;
  const inherited = useResolveClassNames(useContext(IconColorContext)).color;
  const foreground = useThemeColor('foreground');
  if (color) return color;
  if (typeof own === 'string') return own;
  return typeof inherited === 'string' ? inherited : foreground;
}

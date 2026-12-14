import type { Text } from 'react-native';

import type { HeaderProps } from './header.types.js';
import { nativeTextPart } from '../shared/native-parts.js';

export type * from './header.types.js';
export type HeaderRootRef = Text;

const HeaderRoot = nativeTextPart<HeaderProps>(
  'Header',
  // Native text resolves left against the layout direction, so this is the inline start.
  'w-full px-2 pt-1.5 pb-1 text-left text-xs font-medium text-muted'
);

export const Header = Object.assign(HeaderRoot, { Root: HeaderRoot });

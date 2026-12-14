import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/header/index.js';
import type { PlatformOptions, TextOptions } from '../shared/platform-options.js';

export interface HeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Header>>;
  nativeProps?: TextOptions;
}

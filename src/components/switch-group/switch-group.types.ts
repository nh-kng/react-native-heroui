import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/switch-group/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface SwitchGroupProps {
  children?: ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.SwitchGroup<'div'>>,
    'orientation' | 'accessibilityLabel' | 'aria-label' | 'role'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role' | 'accessibilityRole'>;
}

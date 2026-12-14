import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/toolbar/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface ToolbarProps {
  children?: ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  isAttached?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Toolbar>,
    'orientation' | 'isAttached' | 'accessibilityLabel' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role' | 'accessibilityRole'>;
}

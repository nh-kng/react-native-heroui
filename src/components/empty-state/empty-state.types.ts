import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/empty-state/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface EmptyStateProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.EmptyState<'div'>>>;
  nativeProps?: ViewOptions;
}

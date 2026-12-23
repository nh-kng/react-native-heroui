import type { ComponentProps, ReactNode } from 'react';

import type { AvatarProps } from '../avatar/avatar.types.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface AvatarGroupProps {
  children?: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: 'accent' | 'information' | 'default' | 'success' | 'warning' | 'danger';
  /** Wraps avatars with gaps instead of stacking them. */
  isGrid?: boolean;
  /** Number of avatars to show before the overflow count. Omit to show all. */
  max?: number;
  overlap?: 'clip' | 'ring';
  webProps?: PlatformOptions<ComponentProps<'div'>, 'color'>;
  nativeProps?: ViewOptions;
}

export type AvatarGroupCountProps = AvatarProps;

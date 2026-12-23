import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/badge/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export interface BadgeProps {
  children?: ReactNode;
  className?: string;
  color?: 'default' | 'accent' | 'information' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'soft';
  placement?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Badge<'span'>>,
    'color' | 'size' | 'variant' | 'placement'
  >;
  nativeProps?: ViewOptions;
}

export interface BadgeAnchorProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Badge.Anchor<'span'>>>;
  nativeProps?: ViewOptions;
}

export interface BadgeLabelProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Badge.Label<'span'>>>;
  nativeProps?: TextOptions;
}

import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/kbd/index.js';
import type { KbdKey } from '../../primitives/web/components/kbd/kbd.constants.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';
export type { KbdKey };

export interface KbdProps {
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'light';
  webProps?: PlatformOptions<ComponentProps<typeof W.Kbd<'kbd'>>, 'variant'>;
  nativeProps?: ViewOptions;
}

export interface KbdAbbrProps {
  className?: string;
  keyValue: KbdKey;
  webProps?: PlatformOptions<ComponentProps<typeof W.Kbd.Abbr<'abbr'>>, 'keyValue'>;
  nativeProps?: TextOptions;
}

export interface KbdContentProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Kbd.Content<'span'>>>;
  nativeProps?: TextOptions;
}

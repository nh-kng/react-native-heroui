import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/progress-bar/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export interface ProgressBarProps {
  children?: ReactNode;
  className?: string;
  value?: number;
  minValue?: number;
  maxValue?: number;
  isIndeterminate?: boolean;
  /** Replaces the formatted value in output and accessibility text. */
  valueLabel?: string;
  /** Number formatting for the value text. Percent formatting uses the filled fraction. Defaults to percent. */
  formatOptions?: Intl.NumberFormatOptions;
  color?: 'default' | 'accent' | 'information' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ProgressBar>,
    | 'value'
    | 'minValue'
    | 'maxValue'
    | 'isIndeterminate'
    | 'valueLabel'
    | 'formatOptions'
    | 'color'
    | 'size'
    | 'accessibilityLabel'
    | 'aria-label'
    | 'aria-valuenow'
    | 'aria-valuetext'
    | 'aria-valuemin'
    | 'aria-valuemax'
  >;
  nativeProps?: ViewOptions<
    'accessibilityLabel' | 'accessibilityRole' | 'accessibilityValue' | 'role' | 'aria-label'
  >;
}

export interface ProgressBarOutputProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressBar.Output<'span'>>>;
  nativeProps?: TextOptions;
}

export interface ProgressBarTrackProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressBar.Track<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface ProgressBarFillProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressBar.Fill<'div'>>>;
  nativeProps?: ViewOptions;
}

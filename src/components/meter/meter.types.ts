import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/meter/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export interface MeterProps {
  children?: ReactNode;
  className?: string;
  value?: number;
  minValue?: number;
  maxValue?: number;
  /** Replaces the formatted value in output and accessibility text. */
  valueLabel?: string;
  /** Number formatting for the value text. Percent formatting uses the filled fraction. Defaults to percent. */
  formatOptions?: Intl.NumberFormatOptions;
  color?: 'default' | 'accent' | 'information' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Meter>,
    | 'value'
    | 'minValue'
    | 'maxValue'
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

export interface MeterOutputProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Meter.Output<'span'>>>;
  nativeProps?: TextOptions;
}

export interface MeterTrackProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Meter.Track<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface MeterFillProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Meter.Fill<'div'>>>;
  nativeProps?: ViewOptions;
}

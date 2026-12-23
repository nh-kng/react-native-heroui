import type { ComponentProps, ReactNode } from 'react';
import type * as S from 'react-native-svg';

import type * as W from '../../primitives/web/components/progress-circle/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

export interface ProgressCircleProps {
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
    ComponentProps<typeof W.ProgressCircle>,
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

export interface ProgressCircleTrackProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressCircle.Track<'svg'>>>;
  nativeProps?: ViewOptions;
}

export interface ProgressCircleTrackCircleProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressCircle.TrackCircle<'circle'>>>;
  nativeProps?: PlatformOptions<ComponentProps<typeof S.Circle>>;
}

export interface ProgressCircleFillCircleProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ProgressCircle.FillCircle<'circle'>>>;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof S.Circle>,
    'strokeDasharray' | 'strokeDashoffset'
  >;
}

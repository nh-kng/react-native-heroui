import { forwardRef, type ComponentRef } from 'react';

import type {
  ProgressBarProps,
  ProgressBarOutputProps,
  ProgressBarTrackProps,
  ProgressBarFillProps,
} from './progress-bar.types.js';
import * as W from '../../primitives/web/components/progress-bar/index.js';
import { resolveWebColor } from '../shared/web-color.js';

export type * from './progress-bar.types.js';

export type ProgressBarRootRef = ComponentRef<typeof W.ProgressBar>;
const ProgressBarRoot = forwardRef<ProgressBarRootRef, ProgressBarProps>(function ProgressBarRoot(
  {
    children,
    className,
    value,
    minValue,
    maxValue,
    isIndeterminate,
    valueLabel,
    formatOptions,
    color,
    size,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.ProgressBar;
  const web = resolveWebColor('progress-bar', color, className);
  return (
    <Target
      {...webProps}
      ref={ref}
      className={web.className}
      value={value}
      minValue={minValue}
      maxValue={maxValue}
      isIndeterminate={isIndeterminate}
      valueLabel={valueLabel}
      formatOptions={formatOptions}
      color={web.color}
      size={size}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export type ProgressBarOutputRef = ComponentRef<typeof W.ProgressBar.Output<'span'>>;
const ProgressBarOutput = forwardRef<ProgressBarOutputRef, ProgressBarOutputProps>(
  function ProgressBarOutput({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.ProgressBar.Output<'span'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type ProgressBarTrackRef = ComponentRef<typeof W.ProgressBar.Track<'div'>>;
const ProgressBarTrack = forwardRef<ProgressBarTrackRef, ProgressBarTrackProps>(
  function ProgressBarTrack({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.ProgressBar.Track<'div'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type ProgressBarFillRef = ComponentRef<typeof W.ProgressBar.Fill<'div'>>;
const ProgressBarFill = forwardRef<ProgressBarFillRef, ProgressBarFillProps>(
  function ProgressBarFill({ className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.ProgressBar.Fill<'div'>;
    return <Target {...webProps} ref={ref} className={className} />;
  }
);

export const ProgressBar = Object.assign(ProgressBarRoot, {
  Root: ProgressBarRoot,
  Output: ProgressBarOutput,
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
});

import { forwardRef, type ComponentRef } from 'react';

import type {
  ProgressCircleProps,
  ProgressCircleTrackProps,
  ProgressCircleTrackCircleProps,
  ProgressCircleFillCircleProps,
} from './progress-circle.types.js';
import * as W from '../../primitives/web/components/progress-circle/index.js';
import { resolveWebColor } from '../shared/web-color.js';

export type * from './progress-circle.types.js';

export type ProgressCircleRootRef = ComponentRef<typeof W.ProgressCircle>;
const ProgressCircleRoot = forwardRef<ProgressCircleRootRef, ProgressCircleProps>(
  function ProgressCircleRoot(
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
    const Target = W.ProgressCircle;
    const web = resolveWebColor('progress-circle', color, className);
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
  }
);

export type ProgressCircleTrackRef = ComponentRef<typeof W.ProgressCircle.Track<'svg'>>;
const ProgressCircleTrack = forwardRef<ProgressCircleTrackRef, ProgressCircleTrackProps>(
  function ProgressCircleTrack({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.ProgressCircle.Track<'svg'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type ProgressCircleTrackCircleRef = ComponentRef<
  typeof W.ProgressCircle.TrackCircle<'circle'>
>;
const ProgressCircleTrackCircle = forwardRef<
  ProgressCircleTrackCircleRef,
  ProgressCircleTrackCircleProps
>(function ProgressCircleTrackCircle({ className, webProps, nativeProps: _nativeProps }, ref) {
  const Target = W.ProgressCircle.TrackCircle<'circle'>;
  return <Target {...webProps} ref={ref} className={className} />;
});

export type ProgressCircleFillCircleRef = ComponentRef<
  typeof W.ProgressCircle.FillCircle<'circle'>
>;
const ProgressCircleFillCircle = forwardRef<
  ProgressCircleFillCircleRef,
  ProgressCircleFillCircleProps
>(function ProgressCircleFillCircle({ className, webProps, nativeProps: _nativeProps }, ref) {
  const Target = W.ProgressCircle.FillCircle<'circle'>;
  return <Target {...webProps} ref={ref} className={className} />;
});

export const ProgressCircle = Object.assign(ProgressCircleRoot, {
  Root: ProgressCircleRoot,
  Track: ProgressCircleTrack,
  TrackCircle: ProgressCircleTrackCircle,
  FillCircle: ProgressCircleFillCircle,
});

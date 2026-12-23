import { forwardRef, type ComponentRef } from 'react';

import type {
  MeterProps,
  MeterOutputProps,
  MeterTrackProps,
  MeterFillProps,
} from './meter.types.js';
import * as W from '../../primitives/web/components/meter/index.js';
import { resolveWebColor } from '../shared/web-color.js';

export type * from './meter.types.js';

export type MeterRootRef = ComponentRef<typeof W.Meter>;
const MeterRoot = forwardRef<MeterRootRef, MeterProps>(function MeterRoot(
  {
    children,
    className,
    value,
    minValue,
    maxValue,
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
  const Target = W.Meter;
  const web = resolveWebColor('meter', color, className);
  return (
    <Target
      {...webProps}
      ref={ref}
      className={web.className}
      value={value}
      minValue={minValue}
      maxValue={maxValue}
      valueLabel={valueLabel}
      formatOptions={formatOptions}
      color={web.color}
      size={size}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export type MeterOutputRef = ComponentRef<typeof W.Meter.Output<'span'>>;
const MeterOutput = forwardRef<MeterOutputRef, MeterOutputProps>(function MeterOutput(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Meter.Output<'span'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type MeterTrackRef = ComponentRef<typeof W.Meter.Track<'div'>>;
const MeterTrack = forwardRef<MeterTrackRef, MeterTrackProps>(function MeterTrack(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Meter.Track<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type MeterFillRef = ComponentRef<typeof W.Meter.Fill<'div'>>;
const MeterFill = forwardRef<MeterFillRef, MeterFillProps>(function MeterFill(
  { className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Meter.Fill<'div'>;
  return <Target {...webProps} ref={ref} className={className} />;
});

export const Meter = Object.assign(MeterRoot, {
  Root: MeterRoot,
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

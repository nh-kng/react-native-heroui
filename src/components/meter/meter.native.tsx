import type { ComponentType, RefAttributes } from 'react';
import type { Text, View } from 'react-native';

import type {
  MeterFillProps,
  MeterOutputProps,
  MeterProps,
  MeterTrackProps,
} from './meter.types.js';
import { createLinearProgress } from '../shared/linear-progress.native.js';

export type * from './meter.types.js';
export type MeterRootRef = View;
export type MeterOutputRef = Text;
export type MeterTrackRef = View;
export type MeterFillRef = View;

const parts = createLinearProgress('Meter');
const MeterRoot: ComponentType<MeterProps & RefAttributes<MeterRootRef>> = parts.Root;
const MeterOutput: ComponentType<MeterOutputProps & RefAttributes<MeterOutputRef>> = parts.Output;
const MeterTrack: ComponentType<MeterTrackProps & RefAttributes<MeterTrackRef>> = parts.Track;
const MeterFill: ComponentType<MeterFillProps & RefAttributes<MeterFillRef>> = parts.Fill;

export const Meter = Object.assign(MeterRoot, {
  Root: MeterRoot,
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

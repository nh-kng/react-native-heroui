import type { ComponentType, RefAttributes } from 'react';
import type { Text, View } from 'react-native';

import type {
  ProgressBarFillProps,
  ProgressBarOutputProps,
  ProgressBarProps,
  ProgressBarTrackProps,
} from './progress-bar.types.js';
import { createLinearProgress } from '../shared/linear-progress.native.js';

export type * from './progress-bar.types.js';
export type ProgressBarRootRef = View;
export type ProgressBarOutputRef = Text;
export type ProgressBarTrackRef = View;
export type ProgressBarFillRef = View;

const parts = createLinearProgress('ProgressBar');
const ProgressBarRoot: ComponentType<ProgressBarProps & RefAttributes<ProgressBarRootRef>> =
  parts.Root;
const ProgressBarOutput: ComponentType<
  ProgressBarOutputProps & RefAttributes<ProgressBarOutputRef>
> = parts.Output;
const ProgressBarTrack: ComponentType<ProgressBarTrackProps & RefAttributes<ProgressBarTrackRef>> =
  parts.Track;
const ProgressBarFill: ComponentType<ProgressBarFillProps & RefAttributes<ProgressBarFillRef>> =
  parts.Fill;

export const ProgressBar = Object.assign(ProgressBarRoot, {
  Root: ProgressBarRoot,
  Output: ProgressBarOutput,
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
});

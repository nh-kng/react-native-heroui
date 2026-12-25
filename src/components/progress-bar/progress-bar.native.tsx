import type { ComponentType, RefAttributes } from 'react';

import type {
  ProgressBarFillProps,
  ProgressBarOutputProps,
  ProgressBarProps,
  ProgressBarTrackProps,
} from './progress-bar.types.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { createLinearProgress } from '../shared/linear-progress.native.js';

export type * from './progress-bar.types.js';
export type ProgressBarRootRef = RNViewRef;
export type ProgressBarOutputRef = RNTextRef;
export type ProgressBarTrackRef = RNViewRef;
export type ProgressBarFillRef = RNViewRef;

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

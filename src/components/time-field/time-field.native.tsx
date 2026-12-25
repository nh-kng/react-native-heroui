import { forwardRef } from 'react';

import type {
  TimeFieldGroupProps,
  TimeFieldInputProps,
  TimeFieldPrefixProps,
  TimeFieldProps,
  TimeFieldSuffixProps,
} from './time-field.types.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import {
  SegmentGroup,
  SegmentInput,
  SegmentPrefix,
  SegmentProvider,
  SegmentSuffix,
} from '../shared/segment-field.native.js';

export type * from './time-field.types.js';
export type TimeFieldRootRef = RNViewRef;
export type TimeFieldGroupRef = RNViewRef;
export type TimeFieldInputRef = RNViewRef;
export type TimeFieldPrefixRef = RNViewRef;
export type TimeFieldSuffixRef = RNViewRef;

const TimeFieldRoot = forwardRef<TimeFieldRootRef, TimeFieldProps>(function TimeField(
  { webProps: _webProps, onValueChange, ...props },
  ref
) {
  return (
    <SegmentProvider
      {...props}
      kind="time"
      forwardedRef={ref}
      onValueChange={(value) => {
        if (value === null || 'hour' in value) onValueChange?.(value);
      }}
    />
  );
});

const TimeFieldGroup = forwardRef<TimeFieldGroupRef, TimeFieldGroupProps>(function TimeFieldGroup(
  { webProps: _webProps, ...props },
  ref
) {
  return <SegmentGroup {...props} forwardedRef={ref} />;
});

const TimeFieldInput = forwardRef<TimeFieldInputRef, TimeFieldInputProps>(function TimeFieldInput(
  { webProps: _webProps, ...props },
  ref
) {
  return <SegmentInput {...props} forwardedRef={ref} />;
});

const TimeFieldPrefix = forwardRef<TimeFieldPrefixRef, TimeFieldPrefixProps>(
  function TimeFieldPrefix({ webProps: _webProps, ...props }, ref) {
    return <SegmentPrefix {...props} forwardedRef={ref} />;
  }
);

const TimeFieldSuffix = forwardRef<TimeFieldSuffixRef, TimeFieldSuffixProps>(
  function TimeFieldSuffix({ webProps: _webProps, ...props }, ref) {
    return <SegmentSuffix {...props} forwardedRef={ref} />;
  }
);

export const TimeField = Object.assign(TimeFieldRoot, {
  Root: TimeFieldRoot,
  Group: TimeFieldGroup,
  Input: TimeFieldInput,
  Prefix: TimeFieldPrefix,
  Suffix: TimeFieldSuffix,
});

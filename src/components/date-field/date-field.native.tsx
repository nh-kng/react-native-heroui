import { forwardRef } from 'react';

import type {
  DateFieldGroupProps,
  DateFieldInputProps,
  DateFieldPrefixProps,
  DateFieldProps,
  DateFieldSuffixProps,
} from './date-field.types.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import {
  SegmentGroup,
  SegmentInput,
  SegmentPrefix,
  SegmentProvider,
  SegmentSuffix,
} from '../shared/segment-field.native.js';

export type * from './date-field.types.js';
export type DateFieldRootRef = RNViewRef;
export type DateFieldGroupRef = RNViewRef;
export type DateFieldInputRef = RNViewRef;
export type DateFieldPrefixRef = RNViewRef;
export type DateFieldSuffixRef = RNViewRef;

const DateFieldRoot = forwardRef<DateFieldRootRef, DateFieldProps>(function DateField(
  { webProps: _webProps, onValueChange, ...props },
  ref
) {
  return (
    <SegmentProvider
      {...props}
      kind="date"
      forwardedRef={ref}
      onValueChange={(value) => {
        if (value === null || 'year' in value) onValueChange?.(value);
      }}
    />
  );
});

const DateFieldGroup = forwardRef<DateFieldGroupRef, DateFieldGroupProps>(function DateFieldGroup(
  { webProps: _webProps, ...props },
  ref
) {
  return <SegmentGroup {...props} forwardedRef={ref} />;
});

const DateFieldInput = forwardRef<DateFieldInputRef, DateFieldInputProps>(function DateFieldInput(
  { webProps: _webProps, ...props },
  ref
) {
  return <SegmentInput {...props} forwardedRef={ref} />;
});

const DateFieldPrefix = forwardRef<DateFieldPrefixRef, DateFieldPrefixProps>(
  function DateFieldPrefix({ webProps: _webProps, ...props }, ref) {
    return <SegmentPrefix {...props} forwardedRef={ref} />;
  }
);

const DateFieldSuffix = forwardRef<DateFieldSuffixRef, DateFieldSuffixProps>(
  function DateFieldSuffix({ webProps: _webProps, ...props }, ref) {
    return <SegmentSuffix {...props} forwardedRef={ref} />;
  }
);

export const DateField = Object.assign(DateFieldRoot, {
  Root: DateFieldRoot,
  Group: DateFieldGroup,
  Input: DateFieldInput,
  Prefix: DateFieldPrefix,
  Suffix: DateFieldSuffix,
});

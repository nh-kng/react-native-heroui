import { createContext, forwardRef, useContext } from 'react';

import type {
  TimeFieldGroupProps,
  TimeFieldInputProps,
  TimeFieldPrefixProps,
  TimeFieldProps,
  TimeFieldSuffixProps,
  TimeValue,
} from './time-field.types.js';
import * as W from '../../primitives/web/components/time-field/index.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './time-field.types.js';

const FieldStyleContext = createContext<Pick<TimeFieldProps, 'variant' | 'fullWidth'>>({});

export type TimeFieldRootRef = HTMLDivElement;
const TimeFieldRoot = forwardRef<TimeFieldRootRef, TimeFieldProps>(function TimeField(
  {
    children,
    className,
    value,
    defaultValue,
    onValueChange,
    minValue,
    maxValue,
    granularity,
    hourCycle,
    shouldForceLeadingZeros,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    fullWidth,
    variant,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <FieldStyleContext value={{ variant, fullWidth }}>
      <W.TimeField<TimeValue>
        {...webProps}
        ref={ref}
        className={className}
        value={value}
        defaultValue={defaultValue}
        onChange={onValueChange}
        minValue={minValue}
        maxValue={maxValue}
        granularity={granularity}
        hourCycle={hourCycle}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
        isRequired={isRequired}
        isReadOnly={isReadOnly}
        fullWidth={fullWidth}
        aria-label={accessibilityLabel}>
        {children}
      </W.TimeField>
    </FieldStyleContext>
  );
});

export type TimeFieldGroupRef = HTMLDivElement;
const TimeFieldGroup = forwardRef<TimeFieldGroupRef, TimeFieldGroupProps>(function TimeFieldGroup(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const { variant, fullWidth } = useContext(FieldStyleContext);
  return (
    <W.TimeField.Group
      {...webProps}
      {...resolveWebField(variant, className)}
      fullWidth={fullWidth}
      ref={ref}>
      {children}
    </W.TimeField.Group>
  );
});

export type TimeFieldInputRef = HTMLDivElement;
const TimeFieldInput = forwardRef<TimeFieldInputRef, TimeFieldInputProps>(function TimeFieldInput(
  { className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.TimeField.Input {...webProps} ref={ref} className={className}>
      {(segment) => <W.TimeField.Segment segment={segment} />}
    </W.TimeField.Input>
  );
});

export type TimeFieldPrefixRef = HTMLDivElement;
const TimeFieldPrefix = forwardRef<TimeFieldPrefixRef, TimeFieldPrefixProps>(
  function TimeFieldPrefix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.TimeField.Prefix {...webProps} ref={ref} className={className}>
        {children}
      </W.TimeField.Prefix>
    );
  }
);

export type TimeFieldSuffixRef = HTMLDivElement;
const TimeFieldSuffix = forwardRef<TimeFieldSuffixRef, TimeFieldSuffixProps>(
  function TimeFieldSuffix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.TimeField.Suffix {...webProps} ref={ref} className={className}>
        {children}
      </W.TimeField.Suffix>
    );
  }
);

export const TimeField = Object.assign(TimeFieldRoot, {
  Root: TimeFieldRoot,
  Group: TimeFieldGroup,
  Input: TimeFieldInput,
  Prefix: TimeFieldPrefix,
  Suffix: TimeFieldSuffix,
});

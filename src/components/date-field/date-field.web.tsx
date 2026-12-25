import { createContext, forwardRef, useContext } from 'react';

import type {
  DateFieldGroupProps,
  DateFieldInputProps,
  DateFieldPrefixProps,
  DateFieldProps,
  DateFieldSuffixProps,
} from './date-field.types.js';
import * as W from '../../primitives/web/components/date-field/index.js';
import type { DateValue } from '../shared/calendar-state.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './date-field.types.js';

const FieldStyleContext = createContext<Pick<DateFieldProps, 'variant' | 'fullWidth'>>({});

export type DateFieldRootRef = HTMLDivElement;
const DateFieldRoot = forwardRef<DateFieldRootRef, DateFieldProps>(function DateField(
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
      <W.DateField<DateValue>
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
      </W.DateField>
    </FieldStyleContext>
  );
});

export type DateFieldGroupRef = HTMLDivElement;
const DateFieldGroup = forwardRef<DateFieldGroupRef, DateFieldGroupProps>(function DateFieldGroup(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const { variant, fullWidth } = useContext(FieldStyleContext);
  return (
    <W.DateField.Group
      {...webProps}
      {...resolveWebField(variant, className)}
      fullWidth={fullWidth}
      ref={ref}>
      {children}
    </W.DateField.Group>
  );
});

export type DateFieldInputRef = HTMLDivElement;
const DateFieldInput = forwardRef<DateFieldInputRef, DateFieldInputProps>(function DateFieldInput(
  { className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.DateField.Input {...webProps} ref={ref} className={className}>
      {(segment) => <W.DateField.Segment segment={segment} />}
    </W.DateField.Input>
  );
});

export type DateFieldPrefixRef = HTMLDivElement;
const DateFieldPrefix = forwardRef<DateFieldPrefixRef, DateFieldPrefixProps>(
  function DateFieldPrefix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.DateField.Prefix {...webProps} ref={ref} className={className}>
        {children}
      </W.DateField.Prefix>
    );
  }
);

export type DateFieldSuffixRef = HTMLDivElement;
const DateFieldSuffix = forwardRef<DateFieldSuffixRef, DateFieldSuffixProps>(
  function DateFieldSuffix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.DateField.Suffix {...webProps} ref={ref} className={className}>
        {children}
      </W.DateField.Suffix>
    );
  }
);

export const DateField = Object.assign(DateFieldRoot, {
  Root: DateFieldRoot,
  Group: DateFieldGroup,
  Input: DateFieldInput,
  Prefix: DateFieldPrefix,
  Suffix: DateFieldSuffix,
});

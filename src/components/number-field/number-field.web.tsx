import { forwardRef, type ComponentRef } from 'react';

import type {
  NumberFieldDecrementButtonProps,
  NumberFieldGroupProps,
  NumberFieldIncrementButtonProps,
  NumberFieldInputProps,
  NumberFieldProps,
} from './number-field.types.js';
import * as W from '../../primitives/web/components/number-field/index.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './number-field.types.js';

export type NumberFieldRootRef = ComponentRef<typeof W.NumberField>;
const NumberFieldRoot = forwardRef<NumberFieldRootRef, NumberFieldProps>(function NumberField(
  {
    children,
    className,
    value,
    defaultValue,
    onValueChange,
    minValue,
    maxValue,
    step,
    formatOptions,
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
    <W.NumberField
      {...webProps}
      ref={ref}
      {...resolveWebField(variant, className)}
      value={value}
      defaultValue={defaultValue}
      onChange={onValueChange}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      formatOptions={formatOptions}
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      fullWidth={fullWidth}
      aria-label={accessibilityLabel}>
      {children}
    </W.NumberField>
  );
});

export type NumberFieldGroupRef = ComponentRef<typeof W.NumberField.Group>;
const NumberFieldGroup = forwardRef<NumberFieldGroupRef, NumberFieldGroupProps>(
  function NumberFieldGroup({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.NumberField.Group {...webProps} ref={ref} className={className}>
        {children}
      </W.NumberField.Group>
    );
  }
);

export type NumberFieldInputRef = ComponentRef<typeof W.NumberField.Input>;
const NumberFieldInput = forwardRef<NumberFieldInputRef, NumberFieldInputProps>(
  function NumberFieldInput({ className, placeholder, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.NumberField.Input
        {...webProps}
        ref={ref}
        className={className}
        placeholder={placeholder}
      />
    );
  }
);

export type NumberFieldIncrementButtonRef = ComponentRef<typeof W.NumberField.IncrementButton>;
const NumberFieldIncrementButton = forwardRef<
  NumberFieldIncrementButtonRef,
  NumberFieldIncrementButtonProps
>(function NumberFieldIncrementButton(
  { children, className, accessibilityLabel, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.NumberField.IncrementButton
      {...webProps}
      ref={ref}
      className={className}
      aria-label={accessibilityLabel}>
      {children}
    </W.NumberField.IncrementButton>
  );
});

export type NumberFieldDecrementButtonRef = ComponentRef<typeof W.NumberField.DecrementButton>;
const NumberFieldDecrementButton = forwardRef<
  NumberFieldDecrementButtonRef,
  NumberFieldDecrementButtonProps
>(function NumberFieldDecrementButton(
  { children, className, accessibilityLabel, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.NumberField.DecrementButton
      {...webProps}
      ref={ref}
      className={className}
      aria-label={accessibilityLabel}>
      {children}
    </W.NumberField.DecrementButton>
  );
});

export const NumberField = Object.assign(NumberFieldRoot, {
  Root: NumberFieldRoot,
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  IncrementButton: NumberFieldIncrementButton,
  DecrementButton: NumberFieldDecrementButton,
});

import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  ColorFieldGroupProps,
  ColorFieldInputProps,
  ColorFieldPrefixProps,
  ColorFieldProps,
  ColorFieldSuffixProps,
} from './color-field.types.js';
import * as W from '../../primitives/web/components/color-field/index.js';
import { fromAriaColor, toAriaColor } from '../shared/color-web.js';
import { channelSpace } from '../shared/color.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './color-field.types.js';

const FieldStyleContext = createContext<Pick<ColorFieldProps, 'variant' | 'fullWidth'>>({});

export type ColorFieldRootRef = ComponentRef<typeof W.ColorField>;
const ColorFieldRoot = forwardRef<ColorFieldRootRef, ColorFieldProps>(function ColorField(
  {
    children,
    className,
    value,
    defaultValue,
    onValueChange,
    channel,
    colorSpace,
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
      <W.ColorField
        {...webProps}
        ref={ref}
        className={className}
        value={value && toAriaColor(value)}
        defaultValue={defaultValue && toAriaColor(defaultValue)}
        onChange={onValueChange && ((color) => onValueChange(color && fromAriaColor(color)))}
        channel={channel}
        colorSpace={channel && channelSpace(channel, colorSpace)}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
        isRequired={isRequired}
        isReadOnly={isReadOnly}
        fullWidth={fullWidth}
        aria-label={accessibilityLabel}>
        {children}
      </W.ColorField>
    </FieldStyleContext>
  );
});

export type ColorFieldGroupRef = ComponentRef<typeof W.ColorField.Group>;
const ColorFieldGroup = forwardRef<ColorFieldGroupRef, ColorFieldGroupProps>(
  function ColorFieldGroup({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const { variant, fullWidth } = useContext(FieldStyleContext);
    return (
      <W.ColorField.Group
        {...webProps}
        {...resolveWebField(variant, className)}
        fullWidth={fullWidth}
        ref={ref}>
        {children}
      </W.ColorField.Group>
    );
  }
);

export type ColorFieldInputRef = ComponentRef<typeof W.ColorField.Input>;
const ColorFieldInput = forwardRef<ColorFieldInputRef, ColorFieldInputProps>(
  function ColorFieldInput({ className, placeholder, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.ColorField.Input {...webProps} ref={ref} className={className} placeholder={placeholder} />
    );
  }
);

export type ColorFieldPrefixRef = HTMLDivElement;
const ColorFieldPrefix = forwardRef<ColorFieldPrefixRef, ColorFieldPrefixProps>(
  function ColorFieldPrefix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.ColorField.Prefix {...webProps} ref={ref} className={className}>
        {children}
      </W.ColorField.Prefix>
    );
  }
);

export type ColorFieldSuffixRef = HTMLDivElement;
const ColorFieldSuffix = forwardRef<ColorFieldSuffixRef, ColorFieldSuffixProps>(
  function ColorFieldSuffix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.ColorField.Suffix {...webProps} ref={ref} className={className}>
        {children}
      </W.ColorField.Suffix>
    );
  }
);

export const ColorField = Object.assign(ColorFieldRoot, {
  Root: ColorFieldRoot,
  Group: ColorFieldGroup,
  Input: ColorFieldInput,
  Prefix: ColorFieldPrefix,
  Suffix: ColorFieldSuffix,
});

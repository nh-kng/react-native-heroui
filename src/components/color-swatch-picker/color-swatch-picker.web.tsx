import { forwardRef, type ComponentRef } from 'react';

import type {
  ColorSwatchPickerIndicatorProps,
  ColorSwatchPickerItemProps,
  ColorSwatchPickerProps,
  ColorSwatchPickerSwatchProps,
} from './color-swatch-picker.types.js';
import * as W from '../../primitives/web/components/color-swatch-picker/index.js';
import { ariaColorProps, toAriaColor } from '../shared/color-web.js';

export type * from './color-swatch-picker.types.js';

export type ColorSwatchPickerRootRef = ComponentRef<typeof W.ColorSwatchPicker>;
const ColorSwatchPickerRoot = forwardRef<ColorSwatchPickerRootRef, ColorSwatchPickerProps>(
  function ColorSwatchPicker(
    {
      children,
      className,
      value,
      defaultValue,
      onValueChange,
      size,
      variant,
      layout,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const { onChangeEnd: _onChangeEnd, ...colorProps } = ariaColorProps({
      value,
      defaultValue,
      onValueChange,
    });
    return (
      <W.ColorSwatchPicker
        {...webProps}
        {...colorProps}
        ref={ref}
        className={className}
        size={size}
        variant={variant}
        layout={layout}
        aria-label={accessibilityLabel}>
        {children}
      </W.ColorSwatchPicker>
    );
  }
);

export type ColorSwatchPickerItemRef = ComponentRef<typeof W.ColorSwatchPicker.Item>;
const ColorSwatchPickerItem = forwardRef<ColorSwatchPickerItemRef, ColorSwatchPickerItemProps>(
  function ColorSwatchPickerItem(
    {
      color,
      children,
      className,
      isDisabled,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <W.ColorSwatchPicker.Item
        {...webProps}
        ref={ref}
        className={className}
        color={toAriaColor(color).toFormat('rgba')}
        isDisabled={isDisabled}
        aria-label={accessibilityLabel}>
        {children ?? (
          <>
            <ColorSwatchPickerSwatch />
            <ColorSwatchPickerIndicator />
          </>
        )}
      </W.ColorSwatchPicker.Item>
    );
  }
);

export type ColorSwatchPickerSwatchRef = ComponentRef<typeof W.ColorSwatchPicker.Swatch>;
const ColorSwatchPickerSwatch = forwardRef<
  ColorSwatchPickerSwatchRef,
  ColorSwatchPickerSwatchProps
>(function ColorSwatchPickerSwatch({ className, webProps, nativeProps: _nativeProps }, ref) {
  return <W.ColorSwatchPicker.Swatch {...webProps} ref={ref} className={className} />;
});

function ColorSwatchPickerIndicator({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: ColorSwatchPickerIndicatorProps) {
  return (
    <W.ColorSwatchPicker.Indicator {...webProps} className={className}>
      {children}
    </W.ColorSwatchPicker.Indicator>
  );
}

export const ColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Root: ColorSwatchPickerRoot,
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
});

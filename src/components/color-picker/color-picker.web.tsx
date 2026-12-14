import { forwardRef, type ComponentRef } from 'react';

import type {
  ColorPickerContentProps,
  ColorPickerProps,
  ColorPickerTriggerProps,
} from './color-picker.types.js';
import * as W from '../../primitives/web/components/color-picker/index.js';
import { ariaColorProps } from '../shared/color-web.js';

export type * from './color-picker.types.js';

function ColorPickerRoot({
  children,
  className,
  value,
  defaultValue = '#ffffff',
  onValueChange,
  nativeProps: _nativeProps,
}: ColorPickerProps) {
  const { onChangeEnd: _onChangeEnd, ...colorProps } = ariaColorProps({
    value,
    defaultValue,
    onValueChange,
  });
  return (
    <W.ColorPicker {...colorProps} className={className}>
      {children}
    </W.ColorPicker>
  );
}

export type ColorPickerTriggerRef = ComponentRef<typeof W.ColorPicker.Trigger>;
const ColorPickerTrigger = forwardRef<ColorPickerTriggerRef, ColorPickerTriggerProps>(
  function ColorPickerTrigger(
    { children, className, isDisabled, accessibilityLabel, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.ColorPicker.Trigger
        {...webProps}
        ref={ref}
        className={className}
        isDisabled={isDisabled}
        aria-label={accessibilityLabel}>
        {children}
      </W.ColorPicker.Trigger>
    );
  }
);

export type ColorPickerContentRef = ComponentRef<typeof W.ColorPicker.Popover>;
const ColorPickerContent = forwardRef<ColorPickerContentRef, ColorPickerContentProps>(
  function ColorPickerContent(
    { children, className, placement = 'bottom', webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.ColorPicker.Popover
        {...webProps}
        ref={ref}
        className={className}
        placement={`${placement} start`}>
        {children}
      </W.ColorPicker.Popover>
    );
  }
);

export const ColorPicker = Object.assign(ColorPickerRoot, {
  Root: ColorPickerRoot,
  Trigger: ColorPickerTrigger,
  Content: ColorPickerContent,
});

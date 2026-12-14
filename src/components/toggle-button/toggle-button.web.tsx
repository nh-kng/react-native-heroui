import { forwardRef, type ComponentRef } from 'react';

import type { ToggleButtonLabelProps, ToggleButtonProps } from './toggle-button.types.js';
import * as W from '../../primitives/web/components/toggle-button/index.js';

export type * from './toggle-button.types.js';

export type ToggleButtonRootRef = ComponentRef<typeof W.ToggleButton>;
const ToggleButtonRoot = forwardRef<ToggleButtonRootRef, ToggleButtonProps>(function ToggleButton(
  {
    children,
    className,
    id,
    isSelected,
    defaultSelected,
    onSelectedChange,
    isDisabled,
    isIconOnly,
    fullWidth,
    size,
    variant,
    onPress,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.ToggleButton
      {...webProps}
      ref={ref}
      id={id}
      className={className}
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      onChange={onSelectedChange}
      isDisabled={isDisabled}
      isIconOnly={isIconOnly}
      fullWidth={fullWidth}
      size={size}
      variant={variant}
      onPress={onPress && (() => onPress())}
      aria-label={accessibilityLabel}>
      {children}
    </W.ToggleButton>
  );
});

export type ToggleButtonLabelRef = HTMLSpanElement;
const ToggleButtonLabel = forwardRef<ToggleButtonLabelRef, ToggleButtonLabelProps>(
  function ToggleButtonLabel({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <span {...webProps} ref={ref} className={className}>
        {children}
      </span>
    );
  }
);

export const ToggleButton = Object.assign(ToggleButtonRoot, {
  Root: ToggleButtonRoot,
  Label: ToggleButtonLabel,
});

import { forwardRef, type ComponentRef } from 'react';

import type {
  ToggleButtonGroupProps,
  ToggleButtonGroupSeparatorProps,
} from './toggle-button-group.types.js';
import * as W from '../../primitives/web/components/toggle-button-group/index.js';

export type * from './toggle-button-group.types.js';

export type ToggleButtonGroupRootRef = ComponentRef<typeof W.ToggleButtonGroup>;
const ToggleButtonGroupRoot = forwardRef<ToggleButtonGroupRootRef, ToggleButtonGroupProps>(
  function ToggleButtonGroup(
    {
      children,
      className,
      selectionMode,
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      disallowEmptySelection,
      isDisabled,
      isDetached,
      fullWidth,
      size,
      orientation,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <W.ToggleButtonGroup
        {...webProps}
        ref={ref}
        className={className}
        selectionMode={selectionMode}
        selectedKeys={selectedKeys}
        defaultSelectedKeys={defaultSelectedKeys}
        disallowEmptySelection={disallowEmptySelection}
        isDisabled={isDisabled}
        isDetached={isDetached}
        fullWidth={fullWidth}
        size={size}
        orientation={orientation}
        aria-label={accessibilityLabel}
        onSelectionChange={(keys) => onSelectionChange?.(new Set(Array.from(keys, String)))}>
        {children}
      </W.ToggleButtonGroup>
    );
  }
);

function ToggleButtonGroupSeparator({
  className,
  webProps,
  nativeProps: _nativeProps,
}: ToggleButtonGroupSeparatorProps) {
  return <W.ToggleButtonGroup.Separator {...webProps} className={className} />;
}

export const ToggleButtonGroup = Object.assign(ToggleButtonGroupRoot, {
  Root: ToggleButtonGroupRoot,
  Separator: ToggleButtonGroupSeparator,
});

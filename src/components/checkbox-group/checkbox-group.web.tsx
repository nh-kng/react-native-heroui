import { forwardRef, type ComponentRef } from 'react';

import type { CheckboxGroupItemProps, CheckboxGroupProps } from './checkbox-group.types.js';
import { Checkbox } from '../../primitives/web/components/checkbox/index.js';
import * as W from '../../primitives/web/components/checkbox-group/index.js';

export type * from './checkbox-group.types.js';

export type CheckboxGroupRootRef = ComponentRef<typeof W.CheckboxGroup>;
const CheckboxGroupRoot = forwardRef<CheckboxGroupRootRef, CheckboxGroupProps>(
  function CheckboxGroup(
    {
      children,
      className,
      value,
      defaultValue,
      onValueChange,
      isDisabled,
      isInvalid,
      isRequired,
      isReadOnly,
      variant,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <W.CheckboxGroup
        {...webProps}
        ref={ref}
        className={className}
        value={value}
        defaultValue={defaultValue}
        onChange={onValueChange}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
        isRequired={isRequired}
        isReadOnly={isReadOnly}
        variant={variant}
        aria-label={accessibilityLabel}>
        {children}
      </W.CheckboxGroup>
    );
  }
);

export type CheckboxGroupItemRef = ComponentRef<typeof Checkbox>;
const CheckboxGroupItem = forwardRef<CheckboxGroupItemRef, CheckboxGroupItemProps>(
  function CheckboxGroupItem(
    {
      children,
      className,
      value,
      isDisabled,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    return (
      <Checkbox
        {...webProps}
        ref={ref}
        className={className}
        value={value}
        isDisabled={isDisabled}
        aria-label={accessibilityLabel}>
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          {children}
        </Checkbox.Content>
      </Checkbox>
    );
  }
);

export const CheckboxGroup = Object.assign(CheckboxGroupRoot, {
  Root: CheckboxGroupRoot,
  Item: CheckboxGroupItem,
});

import { createContext, forwardRef, useContext } from 'react';
import { Pressable, View } from 'react-native';

import type { CheckboxGroupItemProps, CheckboxGroupProps } from './checkbox-group.types.js';
import { Checkbox } from '../../primitives/native/components/checkbox/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { toggleSelection } from '../shared/selection-state.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './checkbox-group.types.js';
export type CheckboxGroupRootRef = RNViewRef;
export type CheckboxGroupItemRef = RNViewRef;

interface GroupState {
  value: readonly string[];
  toggle: (value: string) => void;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  variant: 'primary' | 'secondary';
}
const GroupContext = createContext<GroupState | null>(null);
const EMPTY: readonly string[] = [];

const CheckboxGroupRoot = forwardRef<CheckboxGroupRootRef, CheckboxGroupProps>(
  function CheckboxGroup(
    {
      children,
      className,
      value,
      defaultValue = EMPTY,
      onValueChange,
      isDisabled = false,
      isInvalid = false,
      isRequired = false,
      isReadOnly = false,
      variant = 'primary',
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const [selected, setSelected] = useControllableValue<readonly string[]>(
      value,
      defaultValue,
      onValueChange && ((next) => onValueChange([...next]))
    );
    const toggle = (key: string) =>
      setSelected([...toggleSelection(new Set(selected), key, 'multiple')]);
    return (
      <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
        <GroupContext
          value={{ value: selected, toggle, isDisabled, isInvalid, isReadOnly, variant }}>
          <View
            {...nativeProps}
            ref={ref}
            role="group"
            accessibilityLabel={accessibilityLabel}
            className={className}>
            {children}
          </View>
        </GroupContext>
      </FormFieldProvider>
    );
  }
);

const CheckboxGroupItem = forwardRef<CheckboxGroupItemRef, CheckboxGroupItemProps>(
  function CheckboxGroupItem(
    { children, className, value, isDisabled = false, accessibilityLabel, nativeProps },
    ref
  ) {
    const group = useContext(GroupContext);
    if (!group) throw new Error('CheckboxGroup.Item must be used within CheckboxGroup');
    const isSelected = group.value.includes(value);
    const disabled = group.isDisabled || isDisabled;
    const toggle = () => {
      if (!group.isReadOnly) group.toggle(value);
    };
    return (
      <Pressable
        {...nativeProps}
        ref={ref}
        accessibilityRole="checkbox"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ checked: isSelected, disabled }}
        disabled={disabled}
        onPress={toggle}
        className={cn(
          'mt-4 flex-row items-center gap-3',
          disabled && 'opacity-disabled',
          className
        )}>
        <Checkbox
          isSelected={isSelected}
          onSelectedChange={toggle}
          isInvalid={group.isInvalid}
          variant={group.variant}
        />
        {wrapNativeText(children, 'shrink text-sm font-medium text-foreground')}
      </Pressable>
    );
  }
);

export const CheckboxGroup = Object.assign(CheckboxGroupRoot, {
  Root: CheckboxGroupRoot,
  Item: CheckboxGroupItem,
});

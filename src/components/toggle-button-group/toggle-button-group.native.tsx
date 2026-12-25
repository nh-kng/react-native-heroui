import { Children, createContext, forwardRef, isValidElement, useContext } from 'react';
import { View } from 'react-native';

import type {
  ToggleButtonGroupProps,
  ToggleButtonGroupSeparatorProps,
} from './toggle-button-group.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { GroupSeparator } from '../shared/group-separator.native.js';
import { segmentAt, type Orientation } from '../shared/segment.js';
import { toggleSelection } from '../shared/selection-state.js';
import {
  ToggleButtonStyleContext,
  ToggleGroupItemContext,
} from '../shared/toggle-group-context.js';
import { ToolbarOrientationContext } from '../shared/toolbar-context.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './toggle-button-group.types.js';
export type ToggleButtonGroupRootRef = RNViewRef;

const EMPTY: ReadonlySet<string> = new Set();
const SeparatorContext = createContext<Orientation | null>('horizontal');

const ToggleButtonGroupRoot = forwardRef<ToggleButtonGroupRootRef, ToggleButtonGroupProps>(
  function ToggleButtonGroup(
    {
      children,
      className,
      selectionMode = 'single',
      selectedKeys,
      defaultSelectedKeys = EMPTY,
      onSelectionChange,
      disallowEmptySelection,
      isDisabled = false,
      isDetached = false,
      fullWidth = false,
      size,
      orientation,
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const toolbar = useContext(ToolbarOrientationContext);
    const direction = orientation ?? toolbar ?? 'horizontal';
    const [selected, setSelected] = useControllableValue(
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange
    );
    const toggle = (key: string) => {
      const next = toggleSelection(selected, key, selectionMode, disallowEmptySelection);
      if (next !== selected) setSelected(next);
    };
    const items = Children.toArray(children).filter(isValidElement);
    return (
      <SeparatorContext value={isDetached ? null : direction}>
        <View
          {...nativeProps}
          ref={ref}
          accessibilityRole={selectionMode === 'single' ? 'radiogroup' : 'toolbar'}
          accessibilityLabel={accessibilityLabel}
          className={cn(
            'justify-center',
            toolbar === 'horizontal' ? 'self-center' : 'self-start',
            direction === 'horizontal' ? 'flex-row items-center' : 'flex-col items-stretch',
            isDetached && 'gap-1',
            fullWidth && 'w-full self-auto',
            className
          )}>
          {items.map((item, index) => (
            <ToggleGroupItemContext
              key={item.key}
              value={{
                selectedKeys: selected,
                toggle,
                selectionMode,
                isDisabled,
                size,
                isStretched: fullWidth && direction === 'horizontal',
                segment: isDetached ? null : segmentAt(index, items.length, direction),
              }}>
              {item}
            </ToggleGroupItemContext>
          ))}
        </View>
      </SeparatorContext>
    );
  }
);

function ToggleButtonGroupSeparator({ className, nativeProps }: ToggleButtonGroupSeparatorProps) {
  const orientation = useContext(SeparatorContext);
  const { isSelected } = useContext(ToggleButtonStyleContext);
  return orientation ? (
    <GroupSeparator
      orientation={orientation}
      className={cn(isSelected ? 'bg-accent-soft-foreground' : 'bg-default-foreground', className)}
      nativeProps={nativeProps}
    />
  ) : null;
}

export const ToggleButtonGroup = Object.assign(ToggleButtonGroupRoot, {
  Root: ToggleButtonGroupRoot,
  Separator: ToggleButtonGroupSeparator,
});

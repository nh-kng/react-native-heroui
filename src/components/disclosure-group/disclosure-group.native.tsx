import { forwardRef } from 'react';
import { View } from 'react-native';

import type { DisclosureGroupProps } from './disclosure-group.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { DisclosureGroupStateContext } from '../shared/disclosure-group-context.js';
import { toggleSelection } from '../shared/selection-state.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './disclosure-group.types.js';
export type DisclosureGroupRootRef = RNViewRef;

const EMPTY: ReadonlySet<string> = new Set();

const DisclosureGroupRoot = forwardRef<DisclosureGroupRootRef, DisclosureGroupProps>(
  function DisclosureGroup(
    {
      children,
      className,
      expandedKeys,
      defaultExpandedKeys = EMPTY,
      onExpandedChange,
      allowsMultipleExpanded = false,
      isDisabled = false,
      nativeProps,
    },
    ref
  ) {
    const [expanded, setExpanded] = useControllableValue(
      expandedKeys,
      defaultExpandedKeys,
      onExpandedChange
    );
    const toggle = (key: string) =>
      setExpanded(toggleSelection(expanded, key, allowsMultipleExpanded ? 'multiple' : 'single'));
    return (
      <DisclosureGroupStateContext value={{ expandedKeys: expanded, toggle, isDisabled }}>
        <View {...nativeProps} ref={ref} className={cn('w-full', className)}>
          {children}
        </View>
      </DisclosureGroupStateContext>
    );
  }
);

export const DisclosureGroup = Object.assign(DisclosureGroupRoot, { Root: DisclosureGroupRoot });

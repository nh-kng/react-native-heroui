import { forwardRef, type ComponentRef } from 'react';

import type { DisclosureGroupProps } from './disclosure-group.types.js';
import * as W from '../../primitives/web/components/disclosure-group/index.js';

export type * from './disclosure-group.types.js';

export type DisclosureGroupRootRef = ComponentRef<typeof W.DisclosureGroup>;
const DisclosureGroupRoot = forwardRef<DisclosureGroupRootRef, DisclosureGroupProps>(
  function DisclosureGroupRoot(
    {
      children,
      className,
      expandedKeys,
      defaultExpandedKeys,
      onExpandedChange,
      allowsMultipleExpanded,
      isDisabled,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const Target = W.DisclosureGroup;
    return (
      <Target
        {...webProps}
        ref={ref}
        className={className}
        expandedKeys={expandedKeys}
        defaultExpandedKeys={defaultExpandedKeys}
        allowsMultipleExpanded={allowsMultipleExpanded}
        isDisabled={isDisabled}
        onExpandedChange={(keys) => onExpandedChange?.(new Set(Array.from(keys, String)))}>
        {children}
      </Target>
    );
  }
);

export const DisclosureGroup = Object.assign(DisclosureGroupRoot, { Root: DisclosureGroupRoot });

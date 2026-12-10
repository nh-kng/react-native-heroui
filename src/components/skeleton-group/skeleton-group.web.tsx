import { createContext, forwardRef, useContext, useMemo } from 'react';

import {
  isSkeletonGroupHidden, skeletonGroupItemLoading, type SkeletonGroupState,
} from './skeleton-group-state.js';
import type { SkeletonGroupItemProps, SkeletonGroupProps } from './skeleton-group.types.js';
import { Skeleton, type SkeletonRootRef } from '../skeleton/skeleton.web.js';

export type * from './skeleton-group.types.js';
export type SkeletonGroupRef = HTMLDivElement;
export type SkeletonGroupItemRef = SkeletonRootRef;

const Context = createContext<SkeletonGroupState | null>(null);

const SkeletonGroupRoot = forwardRef<SkeletonGroupRef, SkeletonGroupProps>(function SkeletonGroup(
  { children, className, isLoading = true, isSkeletonOnly = false, webProps },
  ref
) {
  const value = useMemo(() => ({ isLoading }), [isLoading]);
  if (isSkeletonGroupHidden(isLoading, isSkeletonOnly)) return null;
  return (
    <Context.Provider value={value}>
      <div {...webProps} ref={ref} className={className} data-slot="skeleton-group">
        {children}
      </div>
    </Context.Provider>
  );
});

const SkeletonGroupItem = forwardRef<SkeletonGroupItemRef, SkeletonGroupItemProps>(
  function SkeletonGroupItem({ children, className, webProps }, ref) {
    const isLoading = skeletonGroupItemLoading(useContext(Context));
    return (
      <Skeleton ref={ref} className={className} isLoading={isLoading} webProps={webProps}>
        {children}
      </Skeleton>
    );
  }
);

export const SkeletonGroup = Object.assign(SkeletonGroupRoot, {
  Root: SkeletonGroupRoot,
  Item: SkeletonGroupItem,
});

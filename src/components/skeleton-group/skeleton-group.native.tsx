import type { SkeletonGroupItemProps, SkeletonGroupProps } from './skeleton-group.types.js';
import * as N from '../../primitives/native/components/skeleton-group/index.js';

export type * from './skeleton-group.types.js';

function SkeletonGroupRoot({
  children,
  className,
  isLoading = true,
  isSkeletonOnly = false,
  nativeProps,
}: SkeletonGroupProps) {
  return (
    <N.SkeletonGroup
      {...nativeProps}
      className={className}
      isLoading={isLoading}
      isSkeletonOnly={isSkeletonOnly}>
      {children}
    </N.SkeletonGroup>
  );
}

function SkeletonGroupItem({ children, className, nativeProps }: SkeletonGroupItemProps) {
  return (
    <N.SkeletonGroup.Item {...nativeProps} {...(className === undefined ? {} : { className })}>
      {children}
    </N.SkeletonGroup.Item>
  );
}

export const SkeletonGroup = Object.assign(SkeletonGroupRoot, {
  Root: SkeletonGroupRoot,
  Item: SkeletonGroupItem,
});

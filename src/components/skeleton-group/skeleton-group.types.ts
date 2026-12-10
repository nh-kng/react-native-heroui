import type { ComponentProps, ReactNode } from 'react';

import type { SkeletonGroup } from '../../primitives/native/components/skeleton-group/index.js';
import type { SkeletonProps } from '../skeleton/skeleton.types.js';

type Owned = 'children' | 'className' | 'ref' | 'asChild' | 'isLoading';

export type SkeletonGroupNativeProps = Omit<
  ComponentProps<typeof SkeletonGroup>,
  Owned | 'isSkeletonOnly'
>;
export type SkeletonGroupWebProps = Omit<
  ComponentProps<'div'>,
  Owned | 'dangerouslySetInnerHTML'
>;
export type SkeletonGroupItemNativeProps = Omit<ComponentProps<typeof SkeletonGroup.Item>, Owned>;
export type SkeletonGroupItemWebProps = NonNullable<SkeletonProps['webProps']>;

export interface SkeletonGroupProps {
  children?: ReactNode;
  className?: string;
  isLoading?: boolean;
  isSkeletonOnly?: boolean;
  webProps?: SkeletonGroupWebProps;
  nativeProps?: SkeletonGroupNativeProps;
}

export interface SkeletonGroupItemProps {
  children?: ReactNode;
  className?: string;
  webProps?: SkeletonGroupItemWebProps;
  nativeProps?: SkeletonGroupItemNativeProps;
}

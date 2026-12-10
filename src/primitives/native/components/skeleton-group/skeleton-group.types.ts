/*
 * Derived from heroui-native/src/components/skeleton-group/skeleton-group.types.ts at 1980fbbbd6e8112cf9363614abec683379e89da3.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import type { StyleProp, ViewStyle } from 'react-native';

import type { SkeletonProps } from '../skeleton/skeleton.types.js';

/**
 * Props for the SkeletonGroup root component
 */
export interface SkeletonGroupRootProps extends Omit<SkeletonProps, 'style'> {
  /**
   * When true, hides the entire group when isLoading is false.
   * Use this to prevent layout issues when skeleton contains wrapper elements.
   * @default false
   */
  isSkeletonOnly?: boolean;
  /**
   * Style for the skeleton group container
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Context value for SkeletonGroup provider
 */
export interface SkeletonGroupContextValue extends SkeletonGroupRootProps {}

/**
 * Props for the SkeletonGroup.Item component
 */
export interface SkeletonGroupItemProps extends SkeletonProps {}

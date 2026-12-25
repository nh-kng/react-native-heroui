import { forwardRef } from 'react';
import { View } from 'react-native';

import type { EmptyStateProps } from './empty-state.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { wrapNativeText } from '../shared/native-parts.js';

export type * from './empty-state.types.js';
export type EmptyStateRootRef = RNViewRef;

const EmptyStateRoot = forwardRef<EmptyStateRootRef, EmptyStateProps>(function EmptyState(
  { children, className, nativeProps },
  ref
) {
  return (
    <View {...nativeProps} ref={ref} className={cn('p-2', className)}>
      {wrapNativeText(children || 'No results found', 'text-sm text-muted')}
    </View>
  );
});

export const EmptyState = Object.assign(EmptyStateRoot, { Root: EmptyStateRoot });

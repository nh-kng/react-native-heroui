import { forwardRef, type ComponentRef } from 'react';

import type { EmptyStateProps } from './empty-state.types.js';
import * as W from '../../primitives/web/components/empty-state/index.js';

export type * from './empty-state.types.js';

export type EmptyStateRootRef = ComponentRef<typeof W.EmptyState<'div'>>;
const EmptyStateRoot = forwardRef<EmptyStateRootRef, EmptyStateProps>(function EmptyStateRoot(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.EmptyState<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export const EmptyState = Object.assign(EmptyStateRoot, { Root: EmptyStateRoot });

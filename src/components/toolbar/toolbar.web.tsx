import { forwardRef, type ComponentRef } from 'react';

import type { ToolbarProps } from './toolbar.types.js';
import * as W from '../../primitives/web/components/toolbar/index.js';

export type * from './toolbar.types.js';

export type ToolbarRootRef = ComponentRef<typeof W.Toolbar>;
const ToolbarRoot = forwardRef<ToolbarRootRef, ToolbarProps>(function ToolbarRoot(
  {
    children,
    className,
    orientation,
    isAttached,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.Toolbar;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      orientation={orientation}
      isAttached={isAttached}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export const Toolbar = Object.assign(ToolbarRoot, { Root: ToolbarRoot });

import { forwardRef, type ComponentRef } from 'react';

import type { SwitchGroupProps } from './switch-group.types.js';
import * as W from '../../primitives/web/components/switch-group/index.js';

export type * from './switch-group.types.js';

export type SwitchGroupRootRef = ComponentRef<typeof W.SwitchGroup<'div'>>;
const SwitchGroupRoot = forwardRef<SwitchGroupRootRef, SwitchGroupProps>(function SwitchGroupRoot(
  { children, className, orientation, accessibilityLabel, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.SwitchGroup<'div'>;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      orientation={orientation}
      role="group"
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export const SwitchGroup = Object.assign(SwitchGroupRoot, { Root: SwitchGroupRoot });

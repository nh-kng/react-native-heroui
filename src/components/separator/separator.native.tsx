import { forwardRef, useContext, type ComponentRef } from 'react';

import type { SeparatorProps } from './separator.types.js';
import * as N from '../../primitives/native/components/separator/index.js';
import { ToolbarOrientationContext } from '../shared/toolbar-context.js';
export type * from './separator.types.js';

export type SeparatorRootRef = ComponentRef<typeof N.Separator>;
const SeparatorRoot = forwardRef<SeparatorRootRef, SeparatorProps>(function SeparatorRoot(
  { className, orientation, webProps, nativeProps },
  ref
) {
  const Target = N.Separator;
  const toolbar = useContext(ToolbarOrientationContext);
  const inherited = toolbar && (toolbar === 'horizontal' ? 'vertical' : 'horizontal');
  const resolvedClassName = toolbar
    ? [toolbar === 'horizontal' ? 'h-1/2 self-center' : 'w-1/2 self-center', className]
        .filter(Boolean)
        .join(' ')
    : className;
  return (
    <Target
      {...nativeProps}
      ref={ref}
      className={resolvedClassName}
      orientation={orientation ?? inherited ?? undefined}
    />
  );
});

export const Separator = Object.assign(SeparatorRoot, { Root: SeparatorRoot });

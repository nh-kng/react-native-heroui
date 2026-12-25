import { forwardRef } from 'react';
import { View } from 'react-native';

import type { ToolbarProps } from './toolbar.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { ToolbarOrientationContext } from '../shared/toolbar-context.js';

export type * from './toolbar.types.js';
export type ToolbarRootRef = RNViewRef;

const ToolbarRoot = forwardRef<ToolbarRootRef, ToolbarProps>(function Toolbar(
  {
    children,
    className,
    orientation = 'horizontal',
    isAttached = false,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  return (
    <ToolbarOrientationContext value={orientation}>
      <View
        {...nativeProps}
        ref={ref}
        accessibilityRole="toolbar"
        accessibilityLabel={accessibilityLabel}
        className={cn(
          'gap-2 self-start',
          orientation === 'horizontal' ? 'flex-row items-center' : 'flex-col items-start',
          isAttached && 'rounded-3xl bg-surface p-1 shadow-overlay',
          className
        )}>
        {children}
      </View>
    </ToolbarOrientationContext>
  );
});

export const Toolbar = Object.assign(ToolbarRoot, { Root: ToolbarRoot });

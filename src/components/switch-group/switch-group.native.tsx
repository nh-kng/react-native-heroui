import { forwardRef } from 'react';
import { View } from 'react-native';

import type { SwitchGroupProps } from './switch-group.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

export type * from './switch-group.types.js';
export type SwitchGroupRootRef = RNViewRef;

const SwitchGroupRoot = forwardRef<SwitchGroupRootRef, SwitchGroupProps>(function SwitchGroup(
  { children, className, orientation = 'vertical', accessibilityLabel, nativeProps },
  ref
) {
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="group"
      accessibilityLabel={accessibilityLabel}
      className={cn('gap-6', className)}>
      <View className={cn('gap-4', orientation === 'horizontal' ? 'flex-row' : 'flex-col')}>
        {children}
      </View>
    </View>
  );
});

export const SwitchGroup = Object.assign(SwitchGroupRoot, { Root: SwitchGroupRoot });

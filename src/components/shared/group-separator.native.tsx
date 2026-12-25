import { forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';

import type { ViewOptions } from './platform-options.js';
import type { Orientation } from './segment.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

interface GroupSeparatorProps {
  className?: string;
  orientation: Orientation;
  nativeProps?: ViewOptions;
}

/** Hairline drawn on the leading edge of a grouped control, inside that control. */
export const GroupSeparator = forwardRef<RNViewRef, GroupSeparatorProps>(function GroupSeparator(
  { className, orientation, nativeProps },
  ref
) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View
        {...nativeProps}
        ref={ref}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={cn(
          'absolute rounded-sm bg-foreground opacity-20',
          orientation === 'horizontal' ? 'start-0 top-1/4 h-1/2 w-px' : 'start-1/4 top-0 h-px w-1/2',
          className
        )}
      />
    </View>
  );
});

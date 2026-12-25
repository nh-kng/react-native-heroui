import { Children, forwardRef, isValidElement } from 'react';
import { View } from 'react-native';

import { visibleAvatars } from './avatar-group-state.js';
import type { AvatarGroupCountProps, AvatarGroupProps } from './avatar-group.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { Avatar, type AvatarRootRef } from '../avatar/avatar.native.js';
import { AvatarGroupDefaultsContext } from '../shared/avatar-group-context.js';

export type * from './avatar-group.types.js';
export type AvatarGroupRootRef = RNViewRef;
export type AvatarGroupCountRef = AvatarRootRef;

const AvatarGroupCount = forwardRef<AvatarGroupCountRef, AvatarGroupCountProps>(
  function AvatarGroupCount({ children, className, ...props }, ref) {
    return (
      <Avatar {...props} ref={ref} className={cn('shrink-0', className)}>
        <Avatar.Fallback>{children}</Avatar.Fallback>
      </Avatar>
    );
  }
);

const AvatarGroupRoot = forwardRef<AvatarGroupRootRef, AvatarGroupProps>(function AvatarGroup(
  { children, className, size, color, isGrid = false, max, nativeProps },
  ref
) {
  const items = Children.toArray(children).filter(isValidElement);
  const counts = items.filter((item) => item.type === AvatarGroupCount);
  const { visible, remaining } = visibleAvatars(
    items.filter((item) => item.type !== AvatarGroupCount),
    max
  );
  const overflow =
    remaining > 0 ? [<AvatarGroupCount key="overflow">+{remaining}</AvatarGroupCount>] : [];
  const stack = [...visible, ...(counts.length > 0 ? counts : overflow)];
  return (
    <AvatarGroupDefaultsContext value={{ size, color }}>
      <View
        {...nativeProps}
        ref={ref}
        className={cn('flex-row items-center self-start', isGrid && 'flex-wrap gap-3', className)}>
        {isGrid
          ? stack
          : stack.map((item, index) => (
              // The 2px seam sits outside each avatar, so the pull includes both seams.
              <View
                key={item.key}
                className={cn(
                  '-m-0.5 rounded-full border-2 border-background',
                  index > 0 && '-ms-2.5'
                )}>
                {item}
              </View>
            ))}
      </View>
    </AvatarGroupDefaultsContext>
  );
});

export const AvatarGroup = Object.assign(AvatarGroupRoot, {
  Root: AvatarGroupRoot,
  Count: AvatarGroupCount,
});

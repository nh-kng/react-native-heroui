import { Children, forwardRef, isValidElement } from 'react';

import { visibleAvatars } from './avatar-group-state.js';
import type { AvatarGroupCountProps, AvatarGroupProps } from './avatar-group.types.js';
import { avatarGroupVariants, cn } from '../../styles/web/index.js';
import { Avatar, type AvatarRootRef } from '../avatar/avatar.web.js';
import { AvatarGroupDefaultsContext } from '../shared/avatar-group-context.js';

export type * from './avatar-group.types.js';
export type AvatarGroupRootRef = HTMLDivElement;
export type AvatarGroupCountRef = AvatarRootRef;

const AvatarGroupCount = forwardRef<AvatarGroupCountRef, AvatarGroupCountProps>(
  function AvatarGroupCount({ children, className, ...props }, ref) {
    return (
      <Avatar {...props} ref={ref} className={cn('avatar-group__count', className)}>
        <Avatar.Fallback>{children}</Avatar.Fallback>
      </Avatar>
    );
  }
);

const AvatarGroupRoot = forwardRef<AvatarGroupRootRef, AvatarGroupProps>(function AvatarGroup(
  {
    children,
    className,
    size,
    color,
    isGrid = false,
    max,
    overlap = 'clip',
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const items = Children.toArray(children).filter(isValidElement);
  const counts = items.filter((item) => item.type === AvatarGroupCount);
  const { visible, remaining } = visibleAvatars(
    items.filter((item) => item.type !== AvatarGroupCount),
    max
  );
  return (
    <AvatarGroupDefaultsContext value={{ size, color }}>
      <div
        {...webProps}
        ref={ref}
        data-slot="avatar-group"
        className={avatarGroupVariants({ isGrid, overlap }).base({ className })}>
        {visible}
        {counts.length > 0
          ? counts
          : remaining > 0 && <AvatarGroupCount>+{remaining}</AvatarGroupCount>}
      </div>
    </AvatarGroupDefaultsContext>
  );
});

export const AvatarGroup = Object.assign(AvatarGroupRoot, {
  Root: AvatarGroupRoot,
  Count: AvatarGroupCount,
});

import { forwardRef, type ComponentRef } from 'react';

import type { BadgeProps, BadgeAnchorProps, BadgeLabelProps } from './badge.types.js';
import * as W from '../../primitives/web/components/badge/index.js';
import { resolveWebColor } from '../shared/web-color.js';

export type * from './badge.types.js';

export type BadgeRootRef = ComponentRef<typeof W.Badge<'span'>>;
const BadgeRoot = forwardRef<BadgeRootRef, BadgeProps>(function BadgeRoot(
  { children, className, color, size, variant, placement, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Badge<'span'>;
  const web = resolveWebColor('badge', color, className);
  return (
    <Target
      {...webProps}
      ref={ref}
      className={web.className}
      color={web.color}
      size={size}
      variant={variant}
      placement={placement}>
      {children}
    </Target>
  );
});

export type BadgeAnchorRef = ComponentRef<typeof W.Badge.Anchor<'span'>>;
const BadgeAnchor = forwardRef<BadgeAnchorRef, BadgeAnchorProps>(function BadgeAnchor(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Badge.Anchor<'span'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type BadgeLabelRef = ComponentRef<typeof W.Badge.Label<'span'>>;
const BadgeLabel = forwardRef<BadgeLabelRef, BadgeLabelProps>(function BadgeLabel(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Badge.Label<'span'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export const Badge = Object.assign(BadgeRoot, {
  Root: BadgeRoot,
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
});

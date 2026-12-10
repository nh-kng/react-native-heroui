import { forwardRef, type ComponentRef } from 'react';
import { RouterProvider } from 'react-aria-components';

import type { LinkProps } from './link.types.js';
import { Link as WebLink } from '../../primitives/web/components/link/index.js';

export type * from './link.types.js';
export type LinkRef = ComponentRef<typeof WebLink.Root>;

const LinkRoot = forwardRef<LinkRef, LinkProps>(function Link(
  {
    href,
    children,
    className,
    isDisabled = false,
    accessibilityLabel,
    onNavigate,
    onNavigationError: _onNavigationError,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const link = (
    <WebLink.Root
      {...webProps}
      ref={ref}
      href={href}
      className={className}
      isDisabled={isDisabled}
      aria-label={accessibilityLabel}>
      {children}
    </WebLink.Root>
  );
  return onNavigate ? (
    <RouterProvider navigate={(path) => onNavigate(path)}>{link}</RouterProvider>
  ) : (
    link
  );
});

export const Link = Object.assign(LinkRoot, { Root: LinkRoot });

import type { ReactElement } from 'react';
import { RouterProvider } from 'react-aria-components';

import type { LinkProps, LinkWebProps } from './link.types.js';
import type { LinkRootProps } from '../../primitives/web/components/link/index.js';

/** Props a router link such as Expo Router's `<Link asChild>` clones onto its child on web. */
export type RouterSlotProps = Pick<
  LinkRootProps,
  'onClick' | 'target' | 'rel' | 'download'
>;

type ResolvedProps = LinkWebProps &
  Pick<LinkRootProps, 'href' | 'isDisabled' | 'aria-label' | 'onClick'>;

export function resolveLinkProps({
  href,
  isDisabled = false,
  accessibilityLabel,
  webProps,
  onClick,
  target,
  rel,
  download,
}: LinkProps & RouterSlotProps): ResolvedProps {
  return {
    ...webProps,
    ...(target !== undefined && { target }),
    ...(rel !== undefined && { rel }),
    ...(download !== undefined && { download }),
    href,
    isDisabled,
    'aria-label': accessibilityLabel,
    onClick,
  };
}

/** Scopes `onNavigate` to one link; without it an app-level RouterProvider still applies. */
export function withLinkNavigation(
  link: ReactElement,
  onNavigate: LinkProps['onNavigate']
): ReactElement {
  return onNavigate ? (
    <RouterProvider navigate={(path) => onNavigate(path)}>{link}</RouterProvider>
  ) : (
    link
  );
}

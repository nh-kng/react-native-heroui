import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';

import { resolveLinkProps, withLinkNavigation, type RouterSlotProps } from './link-root.web.js';
import type { LinkIconProps, LinkLabelProps, LinkProps } from './link.types.js';
import { Link as WebLink } from '../../primitives/web/components/link/index.js';

export type * from './link.types.js';
export type LinkRef = ComponentRef<typeof WebLink.Root>;

const LinkRoot: ForwardRefExoticComponent<LinkProps & RefAttributes<LinkRef>> = forwardRef<
  LinkRef,
  LinkProps & RouterSlotProps
>(function Link(props, ref) {
  return withLinkNavigation(
    <WebLink.Root {...resolveLinkProps(props)} ref={ref} className={props.className}>
      {props.children}
    </WebLink.Root>,
    props.onNavigate
  );
});

const LinkLabel = forwardRef<HTMLSpanElement, LinkLabelProps>(function LinkLabel(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <span {...webProps} ref={ref} className={className}>
      {children}
    </span>
  );
});

function LinkIcon({ children, className, webProps, nativeProps: _nativeProps }: LinkIconProps) {
  return (
    <WebLink.Icon {...webProps} aria-hidden className={className}>
      {children}
    </WebLink.Icon>
  );
}

LinkRoot.displayName = 'Link';
LinkLabel.displayName = 'Link.Label';
LinkIcon.displayName = 'Link.Icon';

export const Link = Object.assign(LinkRoot, { Root: LinkRoot, Label: LinkLabel, Icon: LinkIcon });

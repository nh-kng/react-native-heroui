import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { Link as AriaLink } from 'react-aria-components';

import type {
  LinkButtonIconProps,
  LinkButtonLabelProps,
  LinkButtonProps,
} from './link-button.types.js';
import { ExternalLinkIcon } from '../../primitives/web/components/icons.js';
import { buttonVariants } from '../../styles/web/components/button/button.styles.js';
import {
  resolveLinkProps,
  withLinkNavigation,
  type RouterSlotProps,
} from '../link/link-root.web.js';

export type * from './link-button.types.js';
export type LinkButtonRef = ComponentRef<typeof AriaLink>;

const LinkButtonRoot: ForwardRefExoticComponent<LinkButtonProps & RefAttributes<LinkButtonRef>> =
  forwardRef<LinkButtonRef, LinkButtonProps & RouterSlotProps>(function LinkButton(
    { variant, size, fullWidth, isIconOnly, className, children, nativeProps: _nativeProps, ...link },
    ref
  ) {
    return withLinkNavigation(
      <AriaLink
        data-slot="link-button"
        {...resolveLinkProps(link)}
        ref={ref}
        className={buttonVariants({ variant, size, fullWidth, isIconOnly, className })}>
        {children}
      </AriaLink>,
      link.onNavigate
    );
  });

const LinkButtonLabel = forwardRef<HTMLSpanElement, LinkButtonLabelProps>(function LinkButtonLabel(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <span {...webProps} ref={ref} className={className}>
      {children}
    </span>
  );
});

function LinkButtonIcon({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: LinkButtonIconProps) {
  return (
    <span
      {...webProps}
      aria-hidden
      data-slot={children ? undefined : 'link-icon'}
      className={[
        'pointer-events-none inline-flex shrink-0 items-center justify-center',
        !children && 'opacity-60',
        className,
      ]
        .filter(Boolean)
        .join(' ')}>
      {children ?? <ExternalLinkIcon />}
    </span>
  );
}

LinkButtonRoot.displayName = 'LinkButton';
LinkButtonLabel.displayName = 'LinkButton.Label';
LinkButtonIcon.displayName = 'LinkButton.Icon';

export const LinkButton = Object.assign(LinkButtonRoot, {
  Root: LinkButtonRoot,
  Label: LinkButtonLabel,
  Icon: LinkButtonIcon,
});

import { forwardRef, type ComponentRef } from 'react';
import { Linking } from 'react-native';

import { navigateLink } from './link-navigation.js';
import type { LinkProps } from './link.types.js';
import { LinkButton } from '../../primitives/native/components/link-button/index.js';

export type * from './link.types.js';
export type LinkRef = ComponentRef<typeof LinkButton>;

function reportNavigationError(error: unknown) {
  if (__DEV__) console.warn('Link could not open its href.', error);
}

const LinkRoot = forwardRef<LinkRef, LinkProps>(function Link(
  {
    href,
    children,
    className,
    isDisabled = false,
    accessibilityLabel,
    onNavigate,
    onNavigationError,
    nativeProps,
    webProps: _webProps,
  },
  ref
) {
  return (
    <LinkButton
      {...nativeProps}
      ref={ref}
      className={className}
      isDisabled={isDisabled}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      onPress={() =>
        navigateLink(
          href,
          { isDisabled, onNavigate, onNavigationError },
          (url) => Linking.openURL(url),
          reportNavigationError
        )
      }>
      {children}
    </LinkButton>
  );
});

export const Link = Object.assign(LinkRoot, { Root: LinkRoot });

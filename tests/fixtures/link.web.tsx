import { createRef } from 'react';
import { HeroUIProvider, Link, LinkButton, type LinkButtonRef, type LinkProps, type LinkRef } from '@nh-kng/react-native-heroui';
import { Link as Subpath } from '@nh-kng/react-native-heroui/link';

export const sameExport: typeof Link = Subpath;
export const ref = createRef<LinkRef>();
export const basic = <Link.Root href="https://heroui.com" ref={ref}>HeroUI</Link.Root>;
export const routed = (
  <Subpath
    href="/settings"
    accessibilityLabel="Open settings"
    onNavigate={(href) => href.toUpperCase()}
    onNavigationError={(error) => String(error)}>
    Settings
  </Subpath>
);
export const disabled = <Link href="/terms" isDisabled>Terms</Link>;
export const webOptions = <Link href="https://heroui.com" webProps={{ target: '_blank', rel: 'noreferrer', download: false }}>HeroUI</Link>;
// @ts-expect-error Platform props cannot replace the destination.
export const webHref: LinkProps = { href: '/a', webProps: { href: '/b' } };
// @ts-expect-error Press callbacks compete with navigation.
export const webPress: LinkProps = { href: '/a', webProps: { onPress: () => undefined } };
// @ts-expect-error The adapter owns disabled state.
export const webDisabled: LinkProps = { href: '/a', webProps: { isDisabled: false } };
// @ts-expect-error The shared accessibilityLabel owns the accessible name.
export const webLabel: LinkProps = { href: '/a', webProps: { 'aria-label': 'Other' } };

// A router link such as Expo Router's asChild supplies the destination.
export const routerChild = <Link><Link.Label>About</Link.Label><Link.Icon /></Link>;
export const linkButton = (
  <LinkButton href="/about" variant="secondary" size="lg" fullWidth ref={createRef<LinkButtonRef>()}>
    <LinkButton.Label>About</LinkButton.Label>
    <LinkButton.Icon />
  </LinkButton>
);
export const provider = <HeroUIProvider navigate={(href) => href.toUpperCase()}>{linkButton}</HeroUIProvider>;
// @ts-expect-error Action-only buttons use Button.
export const pressLinkButton = <LinkButton href="/a" onPress={() => undefined}>Press</LinkButton>;
// @ts-expect-error The destination is a string, not a router object.
export const objectHref = <Link href={{ pathname: '/a' }}>Object</Link>;
// @ts-expect-error Action-only links use Button.
export const pressLink = <Link href="/a" onPress={() => undefined}>Press</Link>;
// @ts-expect-error Platform props cannot replace the public className.
export const platformClassName: LinkProps = { href: '/a', nativeProps: { className: 'hidden' } };
// @ts-expect-error Platform props cannot replace children.
export const platformChildren: LinkProps = { href: '/a', webProps: { children: 'Other' } };

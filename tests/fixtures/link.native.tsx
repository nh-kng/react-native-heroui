import { createRef } from 'react';
import { Link, type LinkProps, type LinkRef } from '@nh-kng/react-native-heroui';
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
export const nativeOptions = <Link href="https://heroui.com" nativeProps={{ size: 'sm', hitSlop: 8 }}>HeroUI</Link>;
// @ts-expect-error Press callbacks compete with navigation.
export const nativePress: LinkProps = { href: '/a', nativeProps: { onPress: () => undefined } };
// @ts-expect-error The adapter owns disabled state.
export const nativeDisabled: LinkProps = { href: '/a', nativeProps: { isDisabled: false } };
// @ts-expect-error The adapter owns link semantics.
export const nativeRole: LinkProps = { href: '/a', nativeProps: { accessibilityRole: 'button' } };
// @ts-expect-error LinkButton enforces its ghost variant.
export const nativeVariant: LinkProps = { href: '/a', nativeProps: { variant: 'primary' } };

// @ts-expect-error A destination href is required.
export const missingHref = <Link>Missing</Link>;
// @ts-expect-error The destination is a string, not a router object.
export const objectHref = <Link href={{ pathname: '/a' }}>Object</Link>;
// @ts-expect-error Action-only links use Button.
export const pressLink = <Link href="/a" onPress={() => undefined}>Press</Link>;
// @ts-expect-error Platform props cannot replace the public className.
export const platformClassName: LinkProps = { href: '/a', nativeProps: { className: 'hidden' } };
// @ts-expect-error Platform props cannot replace children.
export const platformChildren: LinkProps = { href: '/a', webProps: { children: 'Other' } };

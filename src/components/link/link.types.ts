import type { ComponentProps, ComponentPropsWithRef, ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';

import type { LinkButton } from '../../primitives/native/components/link-button/index.js';
import type { Link } from '../../primitives/web/components/link/index.js';

type PlatformOptions<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

type Owned =
  | 'children' | 'className' | 'ref' | 'asChild' | 'render' | 'href' | 'isDisabled' | 'disabled'
  | 'onPress' | 'onPressIn' | 'onPressOut' | 'onPressStart' | 'onPressEnd' | 'onPressChange'
  | 'onPressUp' | 'onClick' | 'role' | 'aria-label' | 'aria-disabled';

export type LinkWebProps = PlatformOptions<
  ComponentProps<typeof Link.Root>,
  Owned | 'dangerouslySetInnerHTML'
>;
export type LinkNativeProps = PlatformOptions<
  ComponentProps<typeof LinkButton>,
  Owned | 'onLongPress' | 'accessibilityRole' | 'accessibilityLabel' | 'accessibilityState'
>;

export interface LinkBaseProps {
  /** Destination URL or path. Omit it only when a router link supplies it through `asChild`. */
  href?: string;
  children?: ReactNode;
  className?: string;
  /** @default false */
  isDisabled?: boolean;
  accessibilityLabel?: string;
  /** Handles navigation for this link instead of the app router, browser, or `Linking`. */
  onNavigate?: (href: string) => void;
  /** Handler called when native `Linking` cannot open the destination. */
  onNavigationError?: (error: unknown) => void;
}

export interface LinkProps extends LinkBaseProps {
  webProps?: LinkWebProps;
  nativeProps?: LinkNativeProps;
}

export interface LinkLabelProps {
  children?: ReactNode;
  className?: string;
  webProps?: Omit<ComponentPropsWithRef<'span'>, 'children' | 'className' | 'ref'>;
  nativeProps?: Omit<TextProps, 'children' | 'className'>;
}

export interface LinkIconProps {
  /** Replaces the default arrow. Use `Icon`, which follows the link color on both platforms. */
  children?: ReactNode;
  className?: string;
  webProps?: Omit<ComponentPropsWithRef<'span'>, 'children' | 'className' | 'ref'>;
  nativeProps?: Omit<ViewProps, 'children' | 'className'>;
}

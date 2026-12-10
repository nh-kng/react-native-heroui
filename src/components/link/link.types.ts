import type { ComponentProps, ReactNode } from 'react';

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

export interface LinkProps {
  href: string;
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean;
  accessibilityLabel?: string;
  onNavigate?: (href: string) => void;
  onNavigationError?: (error: unknown) => void;
  webProps?: LinkWebProps;
  nativeProps?: LinkNativeProps;
}

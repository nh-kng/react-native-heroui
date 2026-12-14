import type { ComponentProps, ReactNode } from 'react';

import type * as N from '../../primitives/native/components/list-group/index.js';
import type * as W from '../../primitives/web/components/surface/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';

export interface ListGroupProps {
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'secondary' | 'tertiary' | 'transparent';
  webProps?: PlatformOptions<ComponentProps<typeof W.Surface.Root<'div'>>, 'variant'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.ListGroup>, 'variant'>;
}

export interface ListGroupItemProps {
  children?: ReactNode;
  className?: string;
  /** Makes the row a button. Rows without it are static. */
  onPress?: () => void;
  isDisabled?: boolean;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>, 'onClick' | 'role' | 'tabIndex' | 'aria-label'>;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof N.ListGroup.Item>,
    'onPress' | 'disabled' | 'role' | 'accessibilityRole' | 'accessibilityLabel'
  >;
}

export interface ListGroupItemPrefixProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface ListGroupItemContentProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface ListGroupItemTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: TextOptions;
}

export interface ListGroupItemDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: TextOptions;
}

/** Shows a chevron when it has no children. */
export interface ListGroupItemSuffixProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

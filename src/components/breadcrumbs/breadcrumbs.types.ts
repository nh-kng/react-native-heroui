import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/breadcrumbs/index.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export interface BreadcrumbsProps {
  /** Breadcrumbs.Item elements; the last one is the current page. */
  children?: ReactNode;
  className?: string;
  /** Replaces the chevron between items. */
  separator?: ReactNode;
  isDisabled?: boolean;
  accessibilityLabel?: string;
  /** Replaces default navigation, for example to use an app router. */
  onNavigate?: (href: string) => void;
  onNavigationError?: (error: unknown) => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Breadcrumbs>,
    'items' | 'dependencies' | 'onAction' | 'separator' | 'isDisabled' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role' | 'accessibilityRole'>;
}

export interface BreadcrumbsItemProps {
  children?: ReactNode;
  className?: string;
  href?: string;
  isDisabled?: boolean;
  webProps?: PlatformOptions<ComponentProps<typeof W.Breadcrumbs.Item>, 'href' | 'isDisabled'>;
  nativeProps?: PressableOptions<'accessibilityRole' | 'role'>;
}

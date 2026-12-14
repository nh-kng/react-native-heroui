import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/pagination/index.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';

export interface PaginationProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Pagination<'nav'>>,
    'size' | 'accessibilityLabel' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role' | 'accessibilityRole'>;
}

export interface PaginationSummaryProps {
  children: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.Summary<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface PaginationContentProps {
  children: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.Content<'ul'>>>;
  nativeProps?: ViewOptions;
}

export interface PaginationItemProps {
  children: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.Item<'li'>>>;
  nativeProps?: ViewOptions;
}

export interface PaginationLinkProps {
  children: ReactNode;
  className?: string;
  isActive?: boolean;
  isDisabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Pagination.Link>,
    'isActive' | 'isDisabled' | 'onPress' | 'accessibilityLabel' | 'aria-label' | 'aria-current'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface PaginationPreviousProps {
  children: ReactNode;
  className?: string;
  isDisabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Pagination.Previous>,
    'isDisabled' | 'onPress' | 'accessibilityLabel' | 'aria-label' | 'aria-current'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface PaginationPreviousIconProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.PreviousIcon<'span'>>>;
  nativeProps?: ViewOptions;
}

export interface PaginationNextProps {
  children: ReactNode;
  className?: string;
  isDisabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Pagination.Next>,
    'isDisabled' | 'onPress' | 'accessibilityLabel' | 'aria-label' | 'aria-current'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface PaginationNextIconProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.NextIcon<'span'>>>;
  nativeProps?: ViewOptions;
}

export interface PaginationEllipsisProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Pagination.Ellipsis<'span'>>>;
  nativeProps?: TextOptions;
}

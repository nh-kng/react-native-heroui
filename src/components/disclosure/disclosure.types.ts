import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/disclosure/index.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export interface DisclosureProps {
  children?: ReactNode;
  className?: string;
  /** Expansion key. Required inside DisclosureGroup. */
  id?: string;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  isDisabled?: boolean;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Disclosure>,
    'id' | 'isExpanded' | 'defaultExpanded' | 'onExpandedChange' | 'isDisabled'
  >;
  nativeProps?: ViewOptions<'id'>;
}

export interface DisclosureHeadingProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Disclosure.Heading>>;
  nativeProps?: ViewOptions;
}

export interface DisclosureTriggerProps {
  children?: ReactNode;
  className?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Disclosure.Trigger>,
    'onPress' | 'accessibilityLabel' | 'aria-label' | 'slot'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface DisclosureContentProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Disclosure.Content>>;
  nativeProps?: ViewOptions;
}

export interface DisclosureBodyProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Disclosure.Body<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface DisclosureIndicatorProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Disclosure.Indicator<'svg'>>>;
  nativeProps?: ViewOptions;
}

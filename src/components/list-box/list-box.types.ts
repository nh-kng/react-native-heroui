import type { ComponentProps, ReactNode } from 'react';
import type { ViewProps } from 'react-native';

import type * as W from '../../primitives/web/components/list-box/index.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';
import type { SelectionMode } from '../shared/selection-state.js';

type CollectionProps =
  | 'items'
  | 'dependencies'
  | 'selectionMode'
  | 'selectedKeys'
  | 'defaultSelectedKeys'
  | 'onSelectionChange'
  | 'disallowEmptySelection'
  | 'disabledKeys'
  | 'onAction'
  | 'renderEmptyState'
  | 'aria-label';

export interface ListBoxProps {
  children?: ReactNode;
  className?: string;
  selectionMode?: SelectionMode;
  selectedKeys?: ReadonlySet<string>;
  defaultSelectedKeys?: ReadonlySet<string>;
  onSelectionChange?: (keys: ReadonlySet<string>) => void;
  disallowEmptySelection?: boolean;
  disabledKeys?: ReadonlySet<string>;
  /** Runs when an item is pressed while selection is off. */
  onAction?: (key: string) => void;
  /** Shown when the list has no items. */
  emptyState?: ReactNode;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ListBox<object>>, CollectionProps>;
  nativeProps?: PlatformOptions<ViewProps, 'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface ListBoxItemProps {
  id: string;
  children?: ReactNode;
  className?: string;
  /** Text used for typeahead and as the accessible name. Needed when children are not plain text. */
  textValue?: string;
  isDisabled?: boolean;
  variant?: 'default' | 'danger';
  onAction?: () => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ListBox.Item>,
    'id' | 'textValue' | 'isDisabled' | 'variant' | 'onAction' | 'value'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role' | 'id'>;
}

export interface ListBoxItemIndicatorProps {
  /** Replaces the default checkmark. Rendered only while the item is selected. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: ViewOptions;
}

export interface ListBoxItemTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>, 'slot'>;
  nativeProps?: TextOptions;
}

export interface ListBoxItemDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>, 'slot'>;
  nativeProps?: TextOptions;
}

export interface ListBoxSectionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ListBox.Section>>;
  nativeProps?: ViewOptions;
}

export interface ListBoxSectionLabelProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'header'>>;
  nativeProps?: TextOptions;
}

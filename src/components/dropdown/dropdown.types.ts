import type { ComponentProps, ReactElement, ReactNode } from 'react';

import type * as N from '../../primitives/native/components/menu/index.js';
import type * as NS from '../../primitives/native/components/sub-menu/index.js';
import type * as W from '../../primitives/web/components/dropdown/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

type OpenProps = 'isOpen' | 'defaultOpen' | 'isDefaultOpen' | 'onOpenChange';
type SelectionProps =
  | 'selectionMode'
  | 'selectedKeys'
  | 'defaultSelectedKeys'
  | 'onSelectionChange'
  | 'disallowEmptySelection'
  | 'disabledKeys'
  | 'shouldCloseOnSelect';

export interface DropdownProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  webProps?: PlatformOptions<ComponentProps<typeof W.Dropdown>, OpenProps>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Menu>, OpenProps | 'presentation'>;
}

export interface DropdownTriggerProps {
  /** One pressable element, such as Button. */
  children: PressableElement;
}

export interface DropdownContentProps {
  /** Items, groups, separators, and submenus. */
  children?: ReactNode;
  className?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  accessibilityLabel?: string;
  webProps?: {
    popover?: PlatformOptions<ComponentProps<typeof W.Dropdown.Popover>, OpenProps | 'placement'>;
    menu?: PlatformOptions<
      ComponentProps<typeof W.Dropdown.Menu<object>>,
      SelectionProps | 'items' | 'dependencies' | 'onAction' | 'aria-label'
    >;
  };
  nativeProps?: {
    portal?: PlatformOptions<ComponentProps<typeof N.Menu.Portal>>;
    overlay?: PlatformOptions<ComponentProps<typeof N.Menu.Overlay>>;
    content?: PlatformOptions<
      Extract<ComponentProps<typeof N.Menu.Content>, { presentation: 'popover' }>,
      'presentation' | 'placement' | 'align' | 'accessibilityLabel'
    >;
  };
}

export interface DropdownGroupProps {
  children?: ReactNode;
  className?: string;
  selectionMode?: 'none' | 'single' | 'multiple';
  selectedKeys?: ReadonlySet<string>;
  defaultSelectedKeys?: ReadonlySet<string>;
  onSelectionChange?: (keys: ReadonlySet<string>) => void;
  disallowEmptySelection?: boolean;
  /** Defaults to closing after an action or a single choice, and staying open for multiple. */
  shouldCloseOnSelect?: boolean;
  webProps?: PlatformOptions<ComponentProps<typeof W.Dropdown.Section>, SelectionProps>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Menu.Group>, SelectionProps>;
}

export interface DropdownGroupLabelProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'header'>>;
  nativeProps?: TextOptions;
}

export interface DropdownItemProps {
  id: string;
  children?: ReactNode;
  className?: string;
  /** Text used for typeahead and as the accessible name. Needed when children are not plain text. */
  textValue?: string;
  isDisabled?: boolean;
  variant?: 'default' | 'danger';
  shouldCloseOnSelect?: boolean;
  onAction?: () => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Dropdown.Item>,
    'id' | 'textValue' | 'isDisabled' | 'variant' | 'onAction' | 'shouldCloseOnSelect'
  >;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof N.Menu.Item>,
    | 'id'
    | 'isDisabled'
    | 'variant'
    | 'onPress'
    | 'shouldCloseOnSelect'
    | 'isSelected'
    | 'onSelectedChange'
    | 'accessibilityLabel'
  >;
}

export interface DropdownItemIndicatorProps {
  children?: ReactNode;
  className?: string;
  type?: 'checkmark' | 'dot';
  webProps?: PlatformOptions<ComponentProps<typeof W.Dropdown.ItemIndicator>, 'type'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Menu.ItemIndicator>, 'variant'>;
}

export interface DropdownItemTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>, 'slot'>;
  nativeProps?: TextOptions;
}

export interface DropdownItemDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>, 'slot'>;
  nativeProps?: TextOptions;
}

export interface DropdownSeparatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface DropdownSubmenuProps {
  /** One SubmenuTrigger followed by one SubmenuContent. */
  children: [ReactElement, ReactElement];
  webProps?: PlatformOptions<ComponentProps<typeof W.Dropdown.SubmenuTrigger>>;
  nativeProps?: PlatformOptions<ComponentProps<typeof NS.SubMenu>, OpenProps>;
}

export interface DropdownSubmenuTriggerProps {
  id: string;
  children?: ReactNode;
  className?: string;
  textValue?: string;
  isDisabled?: boolean;
  webProps?: DropdownItemProps['webProps'];
  nativeProps?: PlatformOptions<
    ComponentProps<typeof NS.SubMenu.Trigger>,
    'isDisabled' | 'textValue' | 'accessibilityLabel'
  >;
}

export interface DropdownSubmenuContentProps {
  children?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  webProps?: DropdownContentProps['webProps'];
  nativeProps?: PlatformOptions<ComponentProps<typeof NS.SubMenu.Content>, 'accessibilityLabel'>;
}

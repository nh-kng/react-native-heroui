import type { ComponentProps, ReactNode } from 'react';
import type { ScrollViewProps } from 'react-native';

import type * as W from '../../primitives/web/components/drawer/index.js';
import type { BackdropVariant, PanelPlacement } from '../shared/panel-types.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

export interface DrawerProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Drawer>,
    'state' | 'isOpen' | 'defaultOpen' | 'onOpenChange'
  >;
}

export interface DrawerTriggerProps {
  /** One pressable element, such as Button. */
  children: PressableElement;
}

export interface DrawerContentProps {
  children?: ReactNode;
  className?: string;
  placement?: PanelPlacement;
  /** Allows backdrop presses, swipes, and Escape or the back button to close. Defaults to true. */
  isDismissable?: boolean;
  variant?: BackdropVariant;
  /** Names the panel when it has no Title. */
  accessibilityLabel?: string;
  webProps?: {
    backdrop?: PlatformOptions<
      ComponentProps<typeof W.Drawer.Backdrop>,
      | 'isOpen'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'isDismissable'
      | 'isKeyboardDismissDisabled'
      | 'variant'
    >;
    content?: PlatformOptions<ComponentProps<typeof W.Drawer.Content>, 'placement'>;
    dialog?: PlatformOptions<ComponentProps<typeof W.Drawer.Dialog>, 'aria-label'>;
  };
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface DrawerHandleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.Handle<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface DrawerHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.Header<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface DrawerBodyProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.Body<'div'>>>;
  nativeProps?: PlatformOptions<ScrollViewProps>;
}

export interface DrawerFooterProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.Footer<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface DrawerTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.Heading>, 'slot'>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface DrawerDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'p'>>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface DrawerCloseProps {
  /** One pressable element that closes the panel after its own press handler. */
  children: PressableElement;
}

export interface DrawerCloseTriggerProps {
  /** Replaces the default close icon. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Drawer.CloseTrigger>, 'slot' | 'onPress'>;
  nativeProps?: PressableOptions;
}

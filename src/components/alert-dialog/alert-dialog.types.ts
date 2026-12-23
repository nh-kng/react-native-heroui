import type { ComponentProps, ReactNode } from 'react';
import type { ScrollViewProps } from 'react-native';

import type * as N from '../../primitives/native/components/dialog/index.js';
import type * as W from '../../primitives/web/components/alert-dialog/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

export interface AlertDialogProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.AlertDialog>,
    'state' | 'isOpen' | 'defaultOpen' | 'onOpenChange'
  >;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof N.Dialog>,
    'isOpen' | 'isDefaultOpen' | 'onOpenChange'
  >;
}

export interface AlertDialogTriggerProps {
  /** One pressable element, such as Button. */
  children: PressableElement;
}

export interface AlertDialogContentProps {
  children?: ReactNode;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'cover';
  /** Auto rests on the bottom edge of narrow screens and centers on wider ones. */
  placement?: 'auto' | 'top' | 'center' | 'bottom';
  variant?: 'opaque' | 'blur' | 'transparent';
  /** Allows backdrop presses and Escape or the back button to close. Defaults to false. */
  isDismissable?: boolean;
  /** Names the dialog when it has no Title. */
  accessibilityLabel?: string;
  webProps?: {
    backdrop?: PlatformOptions<
      ComponentProps<typeof W.AlertDialog.Backdrop>,
      | 'isOpen'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'isDismissable'
      | 'isKeyboardDismissDisabled'
      | 'variant'
    >;
    container?: PlatformOptions<
      ComponentProps<typeof W.AlertDialog.Container>,
      'size' | 'placement'
    >;
    dialog?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Dialog>, 'role' | 'aria-label'>;
  };
  nativeProps?: {
    portal?: PlatformOptions<ComponentProps<typeof N.Dialog.Portal>>;
    overlay?: PlatformOptions<
      ComponentProps<typeof N.Dialog.Overlay>,
      'isCloseOnPress' | 'variant'
    >;
    content?: PlatformOptions<
      ComponentProps<typeof N.Dialog.Content>,
      'role' | 'accessibilityLabel' | 'aria-label' | 'isBackDismissDisabled'
    >;
  };
}

export interface AlertDialogHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Header>>;
  nativeProps?: ViewOptions;
}

export interface AlertDialogBodyProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Body>>;
  nativeProps?: PlatformOptions<ScrollViewProps>;
}

export interface AlertDialogFooterProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Footer>>;
  nativeProps?: ViewOptions;
}

export interface AlertDialogIconProps {
  /** Replaces the default status icon. */
  children?: ReactNode;
  className?: string;
  status?: 'default' | 'accent' | 'information' | 'success' | 'warning' | 'danger';
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Icon<'div'>>, 'status'>;
  nativeProps?: ViewOptions;
}

export interface AlertDialogTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.Heading>, 'slot'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Dialog.Title>, 'nativeID'>;
}

export interface AlertDialogDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'p'>, 'id'>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface AlertDialogCloseProps {
  /** One pressable element that closes the dialog after its own press handler. */
  children: PressableElement;
}

export interface AlertDialogCloseTriggerProps {
  /** Replaces the default close icon. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.AlertDialog.CloseTrigger>, 'slot' | 'onPress'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Dialog.Close>, 'onPress'>;
}

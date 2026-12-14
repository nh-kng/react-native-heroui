import type { ComponentProps, ReactNode } from 'react';
import type { ScrollViewProps } from 'react-native';

import type * as N from '../../primitives/native/components/dialog/index.js';
import type * as W from '../../primitives/web/components/modal/index.js';
import type { PlatformOptions, TextOptions, ViewOptions } from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

export interface ModalProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Modal>,
    'state' | 'isOpen' | 'defaultOpen' | 'onOpenChange'
  >;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof N.Dialog>,
    'isOpen' | 'isDefaultOpen' | 'onOpenChange'
  >;
}

export interface ModalTriggerProps {
  /** One pressable element, such as Button. */
  children: PressableElement;
}

export interface ModalContentProps {
  children?: ReactNode;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'cover' | 'full';
  /** Auto rests on the bottom edge of narrow screens and centers on wider ones. */
  placement?: 'auto' | 'top' | 'center' | 'bottom';
  variant?: 'opaque' | 'blur' | 'transparent';
  /** Allows backdrop presses and Escape or the back button to close. Defaults to true. */
  isDismissable?: boolean;
  /** Names the dialog when it has no Title. */
  accessibilityLabel?: string;
  webProps?: {
    backdrop?: PlatformOptions<
      ComponentProps<typeof W.Modal.Backdrop>,
      | 'isOpen'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'isDismissable'
      | 'isKeyboardDismissDisabled'
      | 'variant'
    >;
    container?: PlatformOptions<ComponentProps<typeof W.Modal.Container>, 'size' | 'placement'>;
    dialog?: PlatformOptions<ComponentProps<typeof W.Modal.Dialog>, 'role' | 'aria-label'>;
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

export interface ModalHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.Header<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface ModalBodyProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.Body<'div'>>>;
  nativeProps?: PlatformOptions<ScrollViewProps>;
}

export interface ModalFooterProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.Footer<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface ModalIconProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.Icon<'div'>>>;
  nativeProps?: ViewOptions;
}

export interface ModalTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.Heading>, 'slot'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Dialog.Title>, 'nativeID'>;
}

export interface ModalDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'p'>, 'id'>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface ModalCloseProps {
  /** One pressable element that closes the dialog after its own press handler. */
  children: PressableElement;
}

export interface ModalCloseTriggerProps {
  /** Replaces the default close icon. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Modal.CloseTrigger>, 'slot' | 'onPress'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Dialog.Close>, 'onPress'>;
}

import type { ComponentProps, ReactNode } from 'react';
import type { ScrollViewProps } from 'react-native';

import type * as W from '../../primitives/web/components/sheet/index.js';
import type { BackdropVariant, PanelPlacement, SnapPoint } from '../shared/panel-types.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

export interface SheetProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  placement?: PanelPlacement;
  /** Allows backdrop presses, swipes, and Escape or the back button to close. Defaults to true. */
  isDismissable?: boolean;
  /** Partial resting positions. Full size is always the last one. */
  snapPoints?: SnapPoint[];
  /** Floats the sheet away from the screen edge. */
  isDetached?: boolean;
}

export interface SheetTriggerProps {
  /** One pressable element, such as Button. */
  children: PressableElement;
}

export interface SheetContentProps {
  children?: ReactNode;
  className?: string;
  variant?: BackdropVariant;
  /** Names the panel when it has no Title. */
  accessibilityLabel?: string;
  webProps?: {
    backdrop?: PlatformOptions<ComponentProps<typeof W.Sheet.Backdrop>, 'variant' | 'isExiting'>;
    content?: PlatformOptions<ComponentProps<typeof W.Sheet.Content>>;
    dialog?: PlatformOptions<ComponentProps<typeof W.Sheet.Dialog>, 'aria-label'>;
  };
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface SheetHandleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.Handle>>;
  nativeProps?: ViewOptions;
}

export interface SheetHeaderProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.Header>>;
  nativeProps?: ViewOptions;
}

export interface SheetBodyProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.Body>>;
  nativeProps?: PlatformOptions<ScrollViewProps>;
}

export interface SheetFooterProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.Footer>>;
  nativeProps?: ViewOptions;
}

export interface SheetTitleProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.Heading>, 'slot'>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface SheetDescriptionProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'p'>>;
  nativeProps?: TextOptions<'nativeID'>;
}

export interface SheetCloseProps {
  /** One pressable element that closes the panel after its own press handler. */
  children: PressableElement;
}

export interface SheetCloseTriggerProps {
  /** Replaces the default close icon. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Sheet.CloseTrigger>, 'slot' | 'onPress'>;
  nativeProps?: PressableOptions;
}

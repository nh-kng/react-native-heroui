import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/toggle-button/index.js';
import type { PlatformOptions, PressableOptions, TextOptions } from '../shared/platform-options.js';

export interface ToggleButtonState {
  isSelected: boolean;
  isDisabled: boolean;
}

export interface ToggleButtonProps {
  /** Content, or a function of the selected and disabled state. */
  children?: ReactNode | ((state: ToggleButtonState) => ReactNode);
  className?: string;
  /** Selection key. Required inside ToggleButtonGroup. */
  id?: string;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  isIconOnly?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost';
  onPress?: () => void;
  /** Required for icon-only buttons. */
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ToggleButton>,
    | 'id'
    | 'isSelected'
    | 'defaultSelected'
    | 'onChange'
    | 'isDisabled'
    | 'isIconOnly'
    | 'fullWidth'
    | 'size'
    | 'variant'
    | 'onPress'
    | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role' | 'id'>;
}

export interface ToggleButtonLabelProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>>;
  nativeProps?: TextOptions;
}

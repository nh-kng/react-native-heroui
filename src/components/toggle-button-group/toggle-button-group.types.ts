import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/toggle-button-group/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

type OwnedProps =
  | 'selectionMode'
  | 'selectedKeys'
  | 'defaultSelectedKeys'
  | 'onSelectionChange'
  | 'disallowEmptySelection'
  | 'isDisabled'
  | 'isDetached'
  | 'fullWidth'
  | 'size'
  | 'orientation'
  | 'aria-label';

export interface ToggleButtonGroupProps {
  /** ToggleButton elements, each with an id. */
  children?: ReactNode;
  className?: string;
  selectionMode?: 'single' | 'multiple';
  selectedKeys?: ReadonlySet<string>;
  defaultSelectedKeys?: ReadonlySet<string>;
  onSelectionChange?: (keys: ReadonlySet<string>) => void;
  disallowEmptySelection?: boolean;
  isDisabled?: boolean;
  /** Separates the buttons with a gap instead of joining them. */
  isDetached?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ToggleButtonGroup>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role' | 'accessibilityRole'>;
}

/** Place inside every ToggleButton after the first. */
export interface ToggleButtonGroupSeparatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ToggleButtonGroup.Separator<'span'>>>;
  nativeProps?: ViewOptions;
}

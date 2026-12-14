import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/button-group/index.js';
import type { ButtonProps } from '../button/button.types.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

type InheritedProps = 'size' | 'variant' | 'isDisabled' | 'fullWidth';

export interface ButtonGroupProps extends Pick<ButtonProps, InheritedProps> {
  /** Button elements. Each direct child inherits size, variant, isDisabled, and fullWidth. */
  children?: ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ButtonGroup>,
    InheritedProps | 'orientation' | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

/** Place inside every Button after the first. */
export interface ButtonGroupSeparatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ButtonGroup.Separator<'span'>>>;
  nativeProps?: ViewOptions;
}

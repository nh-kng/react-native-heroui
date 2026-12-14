import type { ComponentProps, ReactNode } from 'react';

import type * as C from '../../primitives/web/components/checkbox/index.js';
import type * as W from '../../primitives/web/components/checkbox-group/index.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export interface CheckboxGroupProps {
  /** Label, Description, Item, and FieldError elements. */
  children?: ReactNode;
  className?: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  variant?: 'primary' | 'secondary';
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.CheckboxGroup>,
    | 'value'
    | 'defaultValue'
    | 'onChange'
    | 'isDisabled'
    | 'isInvalid'
    | 'isRequired'
    | 'isReadOnly'
    | 'variant'
    | 'aria-label'
  >;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface CheckboxGroupItemProps {
  /** Text beside the checkbox. */
  children?: ReactNode;
  className?: string;
  value: string;
  isDisabled?: boolean;
  /** Names the checkbox when children are not text. */
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof C.Checkbox>,
    | 'value'
    | 'isSelected'
    | 'defaultSelected'
    | 'onChange'
    | 'isDisabled'
    | 'isInvalid'
    | 'aria-label'
  >;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

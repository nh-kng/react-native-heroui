import type { ComponentProps, ReactNode } from 'react';

import type * as N from '../../primitives/native/components/control-field/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';

type StateProps = 'isSelected' | 'onSelectedChange' | 'isDisabled' | 'isInvalid' | 'isRequired';

export interface ControlFieldProps {
  /** Label, Description, and an Indicator. Pressing anywhere in the row toggles the control. */
  children?: ReactNode;
  className?: string;
  control?: 'checkbox' | 'switch';
  isSelected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  webProps?: PlatformOptions<ComponentProps<'div'>, 'onClick'>;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof N.ControlField>,
    StateProps | 'onPress' | 'disabled' | 'role' | 'accessibilityRole'
  >;
}

export interface ControlFieldIndicatorProps {
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

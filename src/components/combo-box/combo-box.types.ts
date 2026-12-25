import type { ComponentProps, ReactNode } from 'react';
import type { TextInputProps, ViewProps } from 'react-native';

import type * as W from '../../primitives/web/components/combo-box/index.js';
import type { Input } from '../../primitives/web/components/input/index.js';
import type { ChoiceOption, ChoiceSelection } from '../shared/choice-selection.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export type {
  ListBoxItemProps as ComboBoxItemProps,
  ListBoxItemIndicatorProps as ComboBoxItemIndicatorProps,
  ListBoxItemTitleProps as ComboBoxItemTitleProps,
  ListBoxItemDescriptionProps as ComboBoxItemDescriptionProps,
  ListBoxSectionProps as ComboBoxSectionProps,
  ListBoxSectionLabelProps as ComboBoxSectionLabelProps,
} from '../list-box/list-box.types.js';

export type ComboBoxOption = ChoiceOption;

type OwnedProps =
  | 'items'
  | 'defaultItems'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'selectedKey'
  | 'defaultSelectedKey'
  | 'onSelectionChange'
  | 'selectionMode'
  | 'inputValue'
  | 'defaultInputValue'
  | 'onInputChange'
  | 'onOpenChange'
  | 'menuTrigger'
  | 'allowsCustomValue'
  | 'allowsEmptyCollection'
  | 'disabledKeys'
  | 'isDisabled'
  | 'isInvalid'
  | 'isRequired'
  | 'isReadOnly'
  | 'fullWidth'
  | 'variant'
  | 'aria-label';

interface ComboBoxBaseProps {
  children?: ReactNode;
  className?: string;
  /** Every option, in display order. Labels are used for filtering and for the selected text. */
  items: readonly ComboBoxOption[];
  inputValue?: string;
  defaultInputValue?: string;
  onInputChange?: (value: string) => void;
  onOpenChange?: (isOpen: boolean) => void;
  /** What opens the list besides the trigger button. Defaults to focus. */
  menuTrigger?: 'focus' | 'input' | 'manual';
  /** Keeps text that matches no option when the field loses focus. */
  allowsCustomValue?: boolean;
  /** Keeps the list open, showing the empty state, when nothing matches. */
  allowsEmptyCollection?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ComboBox>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export type ComboBoxProps = ComboBoxBaseProps & ChoiceSelection;

export interface ComboBoxInputGroupProps {
  /** Input followed by Trigger. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface ComboBoxInputProps {
  className?: string;
  placeholder?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof Input>,
    'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'disabled' | 'readOnly'
  >;
  nativeProps?: PlatformOptions<
    TextInputProps,
    | 'value'
    | 'defaultValue'
    | 'onChangeText'
    | 'placeholder'
    | 'editable'
    | 'readOnly'
    | 'accessibilityLabel'
    | 'accessibilityRole'
    | 'role'
  >;
}

export interface ComboBoxTriggerProps {
  /** Replaces the default chevron. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ComboBox.Trigger>, 'slot' | 'onPress'>;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface ComboBoxValueProps {
  /** Shown while nothing is selected. */
  placeholder?: string;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.ComboBox.Value<object>>>;
  nativeProps?: PlatformOptions<ViewProps>;
}

export interface ComboBoxContentProps {
  /** Defaults to one item with a checkmark for every option. */
  children?: ReactNode;
  className?: string;
  /** Shown when nothing matches and allowsEmptyCollection is set. */
  emptyState?: ReactNode;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.ComboBox.Popover>,
    'isOpen' | 'defaultOpen' | 'onOpenChange'
  >;
  nativeProps?: ViewOptions;
}

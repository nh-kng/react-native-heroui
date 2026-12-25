import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/autocomplete/index.js';
import type { ChoiceOption, ChoiceSelection } from '../shared/choice-selection.js';
import type { FieldVariant } from '../shared/field-variant.js';
import type {
  PlatformOptions,
  PressableOptions,
  TextOptions,
  ViewOptions,
} from '../shared/platform-options.js';

export type {
  ListBoxItemProps as AutocompleteItemProps,
  ListBoxItemIndicatorProps as AutocompleteItemIndicatorProps,
  ListBoxItemTitleProps as AutocompleteItemTitleProps,
  ListBoxItemDescriptionProps as AutocompleteItemDescriptionProps,
  ListBoxSectionProps as AutocompleteSectionProps,
  ListBoxSectionLabelProps as AutocompleteSectionLabelProps,
} from '../list-box/list-box.types.js';

export type AutocompleteOption = ChoiceOption;

type OwnedProps =
  | 'items'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'selectedKey'
  | 'defaultSelectedKey'
  | 'onSelectionChange'
  | 'selectionMode'
  | 'disabledKeys'
  | 'isOpen'
  | 'defaultOpen'
  | 'onOpenChange'
  | 'isDisabled'
  | 'isInvalid'
  | 'isRequired'
  | 'fullWidth'
  | 'variant'
  | 'onClear'
  | 'aria-label';

interface AutocompleteBaseProps {
  children?: ReactNode;
  className?: string;
  /** Every option, in display order. Labels are used for filtering and for the selected text. */
  items: readonly AutocompleteOption[];
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onClear?: () => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Autocomplete>, OwnedProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export type AutocompleteProps = AutocompleteBaseProps & ChoiceSelection;

export interface AutocompleteTriggerProps {
  /** Value, optionally followed by ClearButton. The chevron is added automatically. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Autocomplete.Trigger>, 'isDisabled'>;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface AutocompleteValueProps {
  placeholder?: string;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Autocomplete.Value>>;
  nativeProps?: TextOptions;
}

export interface AutocompleteClearButtonProps {
  className?: string;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<'button'>, 'aria-label' | 'disabled' | 'onClick'>;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
}

export interface AutocompleteContentProps {
  /** Defaults to one item with a checkmark for every option. */
  children?: ReactNode;
  className?: string;
  searchPlaceholder?: string;
  /** Names the search field. Defaults to Search. */
  searchLabel?: string;
  /** Shown when nothing matches. Defaults to EmptyState text. */
  emptyState?: ReactNode;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Autocomplete.Popover>,
    'isOpen' | 'defaultOpen' | 'onOpenChange'
  >;
  nativeProps?: ViewOptions;
}

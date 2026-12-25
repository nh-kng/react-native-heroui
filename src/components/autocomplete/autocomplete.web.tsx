import { createContext, forwardRef, useContext, type ComponentRef } from 'react';
import { useFilter } from 'react-aria-components/Autocomplete';

import type {
  AutocompleteClearButtonProps,
  AutocompleteContentProps,
  AutocompleteOption,
  AutocompleteProps,
  AutocompleteTriggerProps,
  AutocompleteValueProps,
} from './autocomplete.types.js';
import * as W from '../../primitives/web/components/autocomplete/index.js';
import { EmptyState } from '../../primitives/web/components/empty-state/index.js';
import { ListBox as WebListBox } from '../../primitives/web/components/list-box/index.js';
import { SearchField } from '../../primitives/web/components/search-field/index.js';
import { ListBox } from '../list-box/list-box.web.js';
import { useChoiceSelection } from '../shared/choice-selection.js';
import { defaultItems } from '../shared/default-items.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './autocomplete.types.js';
export type {
  ListBoxItemRef as AutocompleteItemRef,
  ListBoxSectionRef as AutocompleteSectionRef,
  ListBoxSectionLabelRef as AutocompleteSectionLabelRef,
} from '../list-box/list-box.web.js';

const ItemsContext = createContext<readonly AutocompleteOption[]>([]);

export type AutocompleteRootRef = HTMLDivElement;
const AutocompleteRoot = forwardRef<AutocompleteRootRef, AutocompleteProps>(
  function Autocomplete(props, ref) {
    const {
      children,
      className,
      items,
      isOpen,
      defaultOpen,
      onOpenChange,
      onClear,
      isDisabled,
      isInvalid,
      isRequired,
      fullWidth,
      variant,
      accessibilityLabel,
      webProps,
    } = props;
    const { keys, setKeys, isMultiple } = useChoiceSelection(props);
    const shared = {
      ...webProps,
      ref,
      ...resolveWebField(variant, className),
      isOpen,
      defaultOpen,
      onOpenChange,
      onClear,
      disabledKeys: items.filter((item) => item.isDisabled).map((item) => item.value),
      isDisabled,
      isInvalid,
      isRequired,
      fullWidth,
      'aria-label': accessibilityLabel,
    };
    return (
      <ItemsContext value={items}>
        {isMultiple ? (
          <W.Autocomplete<object, 'multiple'>
            {...shared}
            selectionMode="multiple"
            value={[...keys]}
            onChange={(next) => setKeys(new Set(next.map(String)))}>
            {children}
          </W.Autocomplete>
        ) : (
          <W.Autocomplete<object, 'single'>
            {...shared}
            selectionMode="single"
            value={[...keys][0] ?? null}
            onChange={(next) => setKeys(new Set(next === null ? [] : [String(next)]))}>
            {children}
          </W.Autocomplete>
        )}
      </ItemsContext>
    );
  }
);

export type AutocompleteTriggerRef = ComponentRef<typeof W.Autocomplete.Trigger>;
const AutocompleteTrigger = forwardRef<AutocompleteTriggerRef, AutocompleteTriggerProps>(
  function AutocompleteTrigger({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.Autocomplete.Trigger {...webProps} ref={ref} className={className}>
        {children}
        <W.Autocomplete.Indicator />
      </W.Autocomplete.Trigger>
    );
  }
);

export type AutocompleteValueRef = ComponentRef<typeof W.Autocomplete.Value>;
const AutocompleteValue = forwardRef<AutocompleteValueRef, AutocompleteValueProps>(
  function AutocompleteValue(
    { placeholder = 'Select an option', className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.Autocomplete.Value {...webProps} ref={ref} className={className}>
        {({ isPlaceholder, defaultChildren, selectedText, state }) =>
          isPlaceholder
            ? placeholder
            : state.selectionManager.selectionMode === 'multiple'
              ? selectedText
              : defaultChildren
        }
      </W.Autocomplete.Value>
    );
  }
);

export type AutocompleteClearButtonRef = HTMLButtonElement;
const AutocompleteClearButton = forwardRef<
  AutocompleteClearButtonRef,
  AutocompleteClearButtonProps
>(function AutocompleteClearButton(
  { className, accessibilityLabel = 'Clear selection', webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Autocomplete.ClearButton
      {...webProps}
      ref={ref}
      className={className}
      aria-label={accessibilityLabel}
    />
  );
});

export type AutocompleteContentRef = ComponentRef<typeof W.Autocomplete.Popover>;
const AutocompleteContent = forwardRef<AutocompleteContentRef, AutocompleteContentProps>(
  function AutocompleteContent(
    {
      children,
      className,
      searchPlaceholder = 'Search...',
      searchLabel = 'Search',
      emptyState,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const items = useContext(ItemsContext);
    const { contains } = useFilter({ sensitivity: 'base' });
    return (
      <W.Autocomplete.Popover {...webProps} ref={ref} className={className}>
        <W.Autocomplete.Filter filter={contains}>
          <SearchField autoFocus aria-label={searchLabel} variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder={searchPlaceholder} />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <WebListBox renderEmptyState={() => emptyState ?? <EmptyState />}>
            {children ?? defaultItems(items, ListBox)}
          </WebListBox>
        </W.Autocomplete.Filter>
      </W.Autocomplete.Popover>
    );
  }
);

export const Autocomplete = Object.assign(AutocompleteRoot, {
  Root: AutocompleteRoot,
  Trigger: AutocompleteTrigger,
  Value: AutocompleteValue,
  ClearButton: AutocompleteClearButton,
  Content: AutocompleteContent,
  Item: ListBox.Item,
  ItemIndicator: ListBox.ItemIndicator,
  ItemTitle: ListBox.ItemTitle,
  ItemDescription: ListBox.ItemDescription,
  Section: ListBox.Section,
  SectionLabel: ListBox.SectionLabel,
});

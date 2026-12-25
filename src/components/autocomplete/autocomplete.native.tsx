import { createContext, forwardRef, useContext, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedRef, type AnimatedRef } from 'react-native-reanimated';

import type {
  AutocompleteClearButtonProps,
  AutocompleteContentProps,
  AutocompleteProps,
  AutocompleteTriggerProps,
  AutocompleteValueProps,
} from './autocomplete.types.js';
import { SearchField } from '../../primitives/native/components/search-field/index.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { CloseIcon } from '../../primitives/native/helpers/internal/components/close-icon.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type {
  TextRef as RNTextRef,
  ViewRef as RNViewRef,
} from '../../primitives/native/helpers/internal/types/index.js';
import { EmptyState } from '../empty-state/empty-state.native.js';
import { ListBox } from '../list-box/list-box.native.js';
import { Chevron } from '../shared/chevron.native.js';
import { choiceLabels, useChoiceSelection, type ChoiceOption } from '../shared/choice-selection.js';
import { defaultItems } from '../shared/default-items.js';
import { fieldClasses } from '../shared/field-classes.js';
import type { FieldVariant } from '../shared/field-variant.js';
import { containsText } from '../shared/filter-options.js';
import { ListPanel } from '../shared/list-panel.native.js';
import { toggleSelection } from '../shared/selection-state.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './autocomplete.types.js';
export type {
  ListBoxItemRef as AutocompleteItemRef,
  ListBoxSectionRef as AutocompleteSectionRef,
  ListBoxSectionLabelRef as AutocompleteSectionLabelRef,
} from '../list-box/list-box.native.js';
export type AutocompleteRootRef = RNViewRef;
export type AutocompleteTriggerRef = RNViewRef;
export type AutocompleteValueRef = RNTextRef;
export type AutocompleteClearButtonRef = RNViewRef;
export type AutocompleteContentRef = RNViewRef;

interface AutocompleteState {
  items: readonly ChoiceOption[];
  keys: ReadonlySet<string>;
  isMultiple: boolean;
  isOpen: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  variant: FieldVariant;
  accessibilityLabel?: string;
  anchor: AnimatedRef<RNViewRef>;
  setOpen: (isOpen: boolean) => void;
  select: (key: string) => void;
  clear: () => void;
}
const AutocompleteContext = createContext<AutocompleteState | null>(null);

function useAutocomplete() {
  const state = useContext(AutocompleteContext);
  if (!state) throw new Error('Autocomplete parts must be used within an Autocomplete');
  return state;
}

const AutocompleteRoot = forwardRef<AutocompleteRootRef, AutocompleteProps>(
  function Autocomplete(props, ref) {
    const {
      children,
      className,
      items,
      isOpen: isOpenProp,
      defaultOpen = false,
      onOpenChange,
      onClear,
      isDisabled = false,
      isInvalid = false,
      isRequired = false,
      fullWidth = false,
      variant = 'primary',
      accessibilityLabel,
      nativeProps,
    } = props;
    const { keys, setKeys, isMultiple } = useChoiceSelection(props);
    const [isOpen, setOpen] = useControllableValue(isOpenProp, defaultOpen, onOpenChange);
    const anchor = useAnimatedRef<RNViewRef>();
    const select = (key: string) => {
      const next = toggleSelection(keys, key, isMultiple ? 'multiple' : 'single', !isMultiple);
      if (next !== keys) setKeys(next);
      if (!isMultiple) setOpen(false);
    };
    const clear = () => {
      setKeys(new Set());
      onClear?.();
    };
    return (
      <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
        <AutocompleteContext
          value={{
            items,
            keys,
            isMultiple,
            isOpen,
            isDisabled,
            isInvalid,
            variant,
            accessibilityLabel,
            anchor,
            setOpen,
            select,
            clear,
          }}>
          <View
            {...nativeProps}
            ref={ref}
            className={cn('gap-1', fullWidth && 'w-full', className)}>
            {children}
          </View>
        </AutocompleteContext>
      </FormFieldProvider>
    );
  }
);

const AutocompleteTrigger = forwardRef<AutocompleteTriggerRef, AutocompleteTriggerProps>(
  function AutocompleteTrigger({ children, className, nativeProps }, ref) {
    const state = useAutocomplete();
    const { anchor, isDisabled, isInvalid, isOpen, variant } = state;
    const color = useThemeColor('field-placeholder');
    const selected = choiceLabels(state.items, state.keys).join(', ');
    return (
      <Animated.View ref={anchor} collapsable={false}>
        <Pressable
          {...nativeProps}
          ref={ref}
          role="combobox"
          accessibilityLabel={state.accessibilityLabel}
          accessibilityValue={{ text: selected }}
          accessibilityState={{ disabled: isDisabled, expanded: isOpen }}
          disabled={isDisabled}
          onPress={() => state.setOpen(!isOpen)}
          className={cn(
            fieldClasses({ variant, isDisabled, isInvalid, isFocused: isOpen }),
            'gap-2 px-3 py-2',
            className
          )}>
          {children}
          <Chevron isOpen={isOpen} color={color} />
        </Pressable>
      </Animated.View>
    );
  }
);

const AutocompleteValue = forwardRef<AutocompleteValueRef, AutocompleteValueProps>(
  function AutocompleteValue({ placeholder = 'Select an option', className, nativeProps }, ref) {
    const { items, keys } = useAutocomplete();
    const labels = choiceLabels(items, keys).join(', ');
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn(
          'flex-1 text-start text-base',
          labels ? 'text-field-foreground' : 'text-field-placeholder',
          className
        )}>
        {labels || placeholder}
      </HeroText>
    );
  }
);

const AutocompleteClearButton = forwardRef<
  AutocompleteClearButtonRef,
  AutocompleteClearButtonProps
>(function AutocompleteClearButton(
  { className, accessibilityLabel = 'Clear selection', nativeProps },
  ref
) {
  const { keys, isDisabled, clear } = useAutocomplete();
  const color = useThemeColor('field-placeholder');
  const isEmpty = keys.size === 0;
  return (
    <Pressable
      hitSlop={12}
      {...nativeProps}
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={isEmpty}
      importantForAccessibility={isEmpty ? 'no-hide-descendants' : 'auto'}
      disabled={isDisabled || isEmpty}
      onPress={clear}
      className={cn(
        'items-center justify-center active:opacity-70',
        isEmpty && 'opacity-0',
        className
      )}>
      <CloseIcon size={16} color={color} />
    </Pressable>
  );
});

const AutocompleteContent = forwardRef<AutocompleteContentRef, AutocompleteContentProps>(
  function AutocompleteContent(props, ref) {
    const { isOpen } = useAutocomplete();
    // Mounting with the panel gives every opening an empty search.
    return isOpen ? <OpenContent {...props} forwardedRef={ref} /> : null;
  }
);

function OpenContent({
  children,
  className,
  searchPlaceholder = 'Search...',
  searchLabel = 'Search',
  emptyState,
  nativeProps,
  forwardedRef,
}: AutocompleteContentProps & { forwardedRef: React.Ref<RNViewRef> }) {
  const state = useAutocomplete();
  const { items, keys, isMultiple } = state;
  const [query, setQuery] = useState('');
  const visible = new Set(
    items.filter(({ label }) => containsText(label, query)).map((item) => item.value)
  );
  return (
    <ListPanel
      hasBackdrop
      forwardedRef={forwardedRef}
      nativeProps={nativeProps}
      className={cn('pt-2', className)}
      anchor={state.anchor}
      onDismiss={() => state.setOpen(false)}
      accessibilityLabel={state.accessibilityLabel}
      isEmpty={visible.size === 0}
      emptyState={emptyState ?? <EmptyState className="items-center" />}
      header={
        <SearchField value={query} onChange={setQuery} className="shrink-0 px-3 py-1">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input
              autoFocus
              variant="secondary"
              accessibilityLabel={searchLabel}
              placeholder={searchPlaceholder}
            />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
      }
      list={{
        selectionMode: isMultiple ? 'multiple' : 'single',
        selectedKeys: keys,
        disabledKeys: new Set(items.filter((item) => item.isDisabled).map((item) => item.value)),
        isVisible: (key) => visible.has(key),
        onPressItem: state.select,
      }}>
      {children ?? defaultItems(items, ListBox)}
    </ListPanel>
  );
}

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

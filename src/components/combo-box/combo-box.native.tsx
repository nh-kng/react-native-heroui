import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedRef, type AnimatedRef } from 'react-native-reanimated';

import type {
  ComboBoxContentProps,
  ComboBoxInputGroupProps,
  ComboBoxInputProps,
  ComboBoxProps,
  ComboBoxTriggerProps,
  ComboBoxValueProps,
} from './combo-box.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroTextInput } from '../../primitives/native/helpers/internal/components/hero-text-input.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type {
  TextInputRef as RNTextInputRef,
  ViewRef as RNViewRef,
} from '../../primitives/native/helpers/internal/types/index.js';
import { ListBox } from '../list-box/list-box.native.js';
import { assignRef } from '../shared/assign-ref.js';
import { Chevron } from '../shared/chevron.native.js';
import { choiceLabels, useChoiceSelection, type ChoiceOption } from '../shared/choice-selection.js';
import { defaultItems } from '../shared/default-items.js';
import { fieldClasses } from '../shared/field-classes.js';
import type { FieldVariant } from '../shared/field-variant.js';
import { containsText } from '../shared/filter-options.js';
import { ListPanel } from '../shared/list-panel.native.js';
import { toggleSelection } from '../shared/selection-state.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './combo-box.types.js';
export type {
  ListBoxItemRef as ComboBoxItemRef,
  ListBoxSectionRef as ComboBoxSectionRef,
  ListBoxSectionLabelRef as ComboBoxSectionLabelRef,
} from '../list-box/list-box.native.js';
export type ComboBoxRootRef = RNViewRef;
export type ComboBoxInputRef = RNTextInputRef;
export type ComboBoxTriggerRef = RNViewRef;
export type ComboBoxValueRef = RNViewRef;
export type ComboBoxContentRef = RNViewRef;

interface ComboBoxState {
  items: readonly ChoiceOption[];
  visible: readonly ChoiceOption[];
  keys: ReadonlySet<string>;
  isMultiple: boolean;
  text: string;
  isOpen: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  variant: FieldVariant;
  accessibilityLabel?: string;
  attachInput: (node: RNTextInputRef | null) => void;
  anchor: AnimatedRef<RNViewRef>;
  type: (text: string) => void;
  focus: () => void;
  blur: () => void;
  toggle: () => void;
  close: () => void;
  select: (key: string) => void;
}
const ComboBoxContext = createContext<ComboBoxState | null>(null);

function useComboBox() {
  const state = useContext(ComboBoxContext);
  if (!state) throw new Error('ComboBox parts must be used within a ComboBox');
  return state;
}

const ComboBoxRoot = forwardRef<ComboBoxRootRef, ComboBoxProps>(function ComboBox(props, ref) {
  const {
    children,
    className,
    items,
    inputValue,
    defaultInputValue,
    onInputChange,
    onOpenChange,
    menuTrigger = 'focus',
    allowsCustomValue = false,
    allowsEmptyCollection = false,
    isDisabled = false,
    isInvalid = false,
    isRequired = false,
    isReadOnly = false,
    fullWidth = false,
    variant = 'primary',
    accessibilityLabel,
    nativeProps,
  } = props;
  const { keys, setKeys, isMultiple } = useChoiceSelection(props);
  const selectedText = isMultiple ? '' : (choiceLabels(items, keys)[0] ?? '');
  const [text, setText] = useControllableValue(
    inputValue,
    defaultInputValue ?? selectedText,
    onInputChange
  );
  const [isExpanded, setExpanded] = useState(false);
  const [isFiltering, setFiltering] = useState(false);
  const input = useRef<RNTextInputRef>(null);
  const attachInput = useCallback((node: RNTextInputRef | null) => {
    input.current = node;
  }, []);
  const anchor = useAnimatedRef<RNViewRef>();

  const visible = isFiltering ? items.filter(({ label }) => containsText(label, text)) : items;
  const isOpen = isExpanded && (visible.length > 0 || allowsEmptyCollection);

  const changeText = (next: string) => {
    if (next !== text) setText(next);
  };
  const open = () => {
    if (isDisabled || isReadOnly || isExpanded) return;
    setFiltering(false);
    setExpanded(true);
    onOpenChange?.(true);
  };
  const close = () => {
    if (!isExpanded) return;
    setExpanded(false);
    onOpenChange?.(false);
  };

  // A controlled value that changes outside the field replaces its text.
  const previousText = useRef(selectedText);
  useEffect(() => {
    if (previousText.current === selectedText) return;
    previousText.current = selectedText;
    if (!isMultiple) changeText(selectedText);
  });

  const state: ComboBoxState = {
    items,
    visible,
    keys,
    isMultiple,
    text,
    isOpen,
    isDisabled,
    isInvalid,
    isReadOnly,
    variant,
    accessibilityLabel,
    attachInput,
    anchor,
    close,
    type: (next) => {
      changeText(next);
      if (next === '' && !isMultiple && keys.size > 0) {
        previousText.current = '';
        setKeys(new Set());
      }
      if (menuTrigger !== 'manual') open();
      setFiltering(true);
    },
    focus: () => {
      if (menuTrigger === 'focus') open();
    },
    blur: () => {
      if (!allowsCustomValue) {
        changeText(selectedText);
      } else if (!isMultiple && keys.size > 0 && text !== selectedText) {
        previousText.current = '';
        setKeys(new Set());
      }
      close();
    },
    toggle: () => {
      if (isExpanded) {
        close();
        return;
      }
      input.current?.focus();
      open();
    },
    select: (key) => {
      const next = toggleSelection(keys, key, isMultiple ? 'multiple' : 'single', !isMultiple);
      if (isMultiple) {
        setKeys(next);
        changeText('');
        setFiltering(false);
        return;
      }
      const label = items.find((item) => item.value === key)?.label ?? key;
      previousText.current = label;
      changeText(label);
      if (next !== keys) setKeys(next);
      close();
    },
  };
  return (
    <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
      <ComboBoxContext value={state}>
        <View {...nativeProps} ref={ref} className={cn('gap-1', fullWidth && 'w-full', className)}>
          {children}
        </View>
      </ComboBoxContext>
    </FormFieldProvider>
  );
});

function ComboBoxInputGroup({ children, className, nativeProps }: ComboBoxInputGroupProps) {
  const { anchor, isDisabled, isInvalid, isOpen, variant } = useComboBox();
  return (
    <Animated.View ref={anchor} collapsable={false}>
      <View
        {...nativeProps}
        className={cn(
          fieldClasses({ variant, isDisabled, isInvalid, isFocused: isOpen }),
          className
        )}>
        {children}
      </View>
    </Animated.View>
  );
}

const ComboBoxInput = forwardRef<ComboBoxInputRef, ComboBoxInputProps>(function ComboBoxInput(
  { className, placeholder, nativeProps },
  ref
) {
  const state = useComboBox();
  const placeholderColor = useThemeColor('field-placeholder');
  const { attachInput } = state;
  const mergedRef = useCallback(
    (node: RNTextInputRef | null) => {
      attachInput(node);
      return assignRef(ref, node);
    },
    [attachInput, ref]
  );
  return (
    <HeroTextInput
      autoCorrect={false}
      autoCapitalize="none"
      placeholderTextColor={placeholderColor}
      {...nativeProps}
      ref={mergedRef}
      role="combobox"
      accessibilityLabel={state.accessibilityLabel}
      accessibilityState={{ disabled: state.isDisabled, expanded: state.isOpen }}
      editable={!state.isDisabled && !state.isReadOnly}
      placeholder={placeholder}
      value={state.text}
      onChangeText={state.type}
      onFocus={(event) => {
        nativeProps?.onFocus?.(event);
        state.focus();
      }}
      onBlur={(event) => {
        nativeProps?.onBlur?.(event);
        state.blur();
      }}
      className={cn('min-w-0 flex-1 px-3 py-0 text-base text-field-foreground', className)}
    />
  );
});

const ComboBoxTrigger = forwardRef<ComboBoxTriggerRef, ComboBoxTriggerProps>(
  function ComboBoxTrigger({ children, className, nativeProps }, ref) {
    const { isDisabled, isOpen, isReadOnly, toggle } = useComboBox();
    const color = useThemeColor('field-placeholder');
    return (
      <Pressable
        hitSlop={8}
        {...nativeProps}
        ref={ref}
        accessibilityRole="button"
        accessibilityLabel="Show suggestions"
        accessibilityState={{ disabled: isDisabled || isReadOnly, expanded: isOpen }}
        disabled={isDisabled || isReadOnly}
        onPress={toggle}
        className={cn(
          'self-stretch items-center justify-center pe-3 active:opacity-70',
          className
        )}>
        {children ?? <Chevron isOpen={isOpen} color={color} />}
      </Pressable>
    );
  }
);

const ComboBoxValue = forwardRef<ComboBoxValueRef, ComboBoxValueProps>(function ComboBoxValue(
  { placeholder, className, nativeProps },
  ref
) {
  const { items, keys } = useComboBox();
  const labels = choiceLabels(items, keys).join(', ');
  if (!labels && !placeholder) return null;
  return (
    <View {...nativeProps} ref={ref} className={className}>
      <HeroText
        className={cn(
          'text-start text-sm',
          labels ? 'text-field-foreground' : 'text-field-placeholder'
        )}>
        {labels || placeholder}
      </HeroText>
    </View>
  );
});

const ComboBoxContent = forwardRef<ComboBoxContentRef, ComboBoxContentProps>(
  function ComboBoxContent({ children, className, emptyState, nativeProps }, ref) {
    const state = useComboBox();
    const { items, visible, keys, isMultiple, isOpen } = state;
    if (!isOpen) return null;
    const visibleKeys = new Set(visible.map((item) => item.value));
    return (
      <ListPanel
        forwardedRef={ref}
        nativeProps={nativeProps}
        className={className}
        anchor={state.anchor}
        onDismiss={state.close}
        accessibilityLabel={state.accessibilityLabel}
        isEmpty={visible.length === 0}
        emptyState={emptyState}
        list={{
          selectionMode: isMultiple ? 'multiple' : 'single',
          selectedKeys: keys,
          disabledKeys: new Set(items.filter((item) => item.isDisabled).map((item) => item.value)),
          isVisible: (key) => visibleKeys.has(key),
          onPressItem: state.select,
        }}>
        {children ?? defaultItems(items, ListBox)}
      </ListPanel>
    );
  }
);

export const ComboBox = Object.assign(ComboBoxRoot, {
  Root: ComboBoxRoot,
  InputGroup: ComboBoxInputGroup,
  Input: ComboBoxInput,
  Trigger: ComboBoxTrigger,
  Value: ComboBoxValue,
  Content: ComboBoxContent,
  Item: ListBox.Item,
  ItemIndicator: ListBox.ItemIndicator,
  ItemTitle: ListBox.ItemTitle,
  ItemDescription: ListBox.ItemDescription,
  Section: ListBox.Section,
  SectionLabel: ListBox.SectionLabel,
});

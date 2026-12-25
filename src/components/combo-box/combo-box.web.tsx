import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  ComboBoxContentProps,
  ComboBoxInputGroupProps,
  ComboBoxInputProps,
  ComboBoxOption,
  ComboBoxProps,
  ComboBoxTriggerProps,
  ComboBoxValueProps,
} from './combo-box.types.js';
import * as W from '../../primitives/web/components/combo-box/index.js';
import { Input } from '../../primitives/web/components/input/index.js';
import { ListBox as WebListBox } from '../../primitives/web/components/list-box/index.js';
import { ListBox } from '../list-box/list-box.web.js';
import { useChoiceSelection } from '../shared/choice-selection.js';
import { defaultItems } from '../shared/default-items.js';
import { resolveWebField } from '../shared/field-variant.js';

export type * from './combo-box.types.js';
export type {
  ListBoxItemRef as ComboBoxItemRef,
  ListBoxSectionRef as ComboBoxSectionRef,
  ListBoxSectionLabelRef as ComboBoxSectionLabelRef,
} from '../list-box/list-box.web.js';

const ItemsContext = createContext<readonly ComboBoxOption[]>([]);

export type ComboBoxRootRef = HTMLDivElement;
const ComboBoxRoot = forwardRef<ComboBoxRootRef, ComboBoxProps>(function ComboBox(props, ref) {
  const {
    children,
    className,
    items,
    inputValue,
    defaultInputValue,
    onInputChange,
    onOpenChange,
    menuTrigger,
    allowsCustomValue,
    allowsEmptyCollection,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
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
    inputValue,
    defaultInputValue,
    onInputChange,
    onOpenChange,
    menuTrigger,
    allowsCustomValue,
    allowsEmptyCollection,
    disabledKeys: items.filter((item) => item.isDisabled).map((item) => item.value),
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    fullWidth,
    'aria-label': accessibilityLabel,
  };
  return (
    <ItemsContext value={items}>
      {isMultiple ? (
        <W.ComboBox<object, 'multiple'>
          {...shared}
          selectionMode="multiple"
          value={[...keys]}
          onChange={(next) => setKeys(new Set(next.map(String)))}>
          {children}
        </W.ComboBox>
      ) : (
        <W.ComboBox<object, 'single'>
          {...shared}
          selectionMode="single"
          value={[...keys][0] ?? null}
          onChange={(next) => setKeys(new Set(next === null ? [] : [String(next)]))}>
          {children}
        </W.ComboBox>
      )}
    </ItemsContext>
  );
});

function ComboBoxInputGroup({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: ComboBoxInputGroupProps) {
  return (
    <W.ComboBox.InputGroup {...webProps} className={className}>
      {children}
    </W.ComboBox.InputGroup>
  );
}

export type ComboBoxInputRef = ComponentRef<typeof Input>;
const ComboBoxInput = forwardRef<ComboBoxInputRef, ComboBoxInputProps>(function ComboBoxInput(
  { className, placeholder, webProps, nativeProps: _nativeProps },
  ref
) {
  const { variant } = useContext(W.ComboBoxContext);
  return (
    <Input
      variant={variant}
      {...webProps}
      ref={ref}
      className={className}
      placeholder={placeholder}
    />
  );
});

export type ComboBoxTriggerRef = ComponentRef<typeof W.ComboBox.Trigger>;
const ComboBoxTrigger = forwardRef<ComboBoxTriggerRef, ComboBoxTriggerProps>(
  function ComboBoxTrigger(
    // InputGroup injects its chrome through extra props on this element.
    { children, className, webProps, nativeProps: _nativeProps, ...groupProps },
    ref
  ) {
    return (
      <W.ComboBox.Trigger {...webProps} {...groupProps} ref={ref} className={className}>
        {children}
      </W.ComboBox.Trigger>
    );
  }
);

export type ComboBoxValueRef = ComponentRef<typeof W.ComboBox.Value>;
const ComboBoxValue = forwardRef<ComboBoxValueRef, ComboBoxValueProps>(function ComboBoxValue(
  { placeholder, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.ComboBox.Value {...webProps} ref={ref} className={className} placeholder={placeholder} />
  );
});

export type ComboBoxContentRef = ComponentRef<typeof W.ComboBox.Popover>;
const ComboBoxContent = forwardRef<ComboBoxContentRef, ComboBoxContentProps>(
  function ComboBoxContent(
    { children, className, emptyState, webProps, nativeProps: _nativeProps },
    ref
  ) {
    const items = useContext(ItemsContext);
    return (
      <W.ComboBox.Popover {...webProps} ref={ref} className={className}>
        <WebListBox renderEmptyState={() => emptyState}>
          {children ?? defaultItems(items, ListBox)}
        </WebListBox>
      </W.ComboBox.Popover>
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

import { forwardRef, type ComponentRef, type ReactNode } from 'react';

import type {
  ListBoxItemDescriptionProps,
  ListBoxItemIndicatorProps,
  ListBoxItemProps,
  ListBoxItemTitleProps,
  ListBoxProps,
  ListBoxSectionLabelProps,
  ListBoxSectionProps,
} from './list-box.types.js';
import { Description } from '../../primitives/web/components/description/index.js';
import { Header } from '../../primitives/web/components/header/index.js';
import { Label } from '../../primitives/web/components/label/index.js';
import * as W from '../../primitives/web/components/list-box/index.js';

export type * from './list-box.types.js';

const isText = (children: ReactNode): children is string | number =>
  typeof children === 'string' || typeof children === 'number';

export type ListBoxRootRef = HTMLDivElement;
const ListBoxRoot = forwardRef<ListBoxRootRef, ListBoxProps>(function ListBox(
  {
    children,
    className,
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    disallowEmptySelection,
    disabledKeys,
    onAction,
    emptyState,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.ListBox
      {...webProps}
      ref={ref}
      className={className}
      aria-label={accessibilityLabel}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      disallowEmptySelection={disallowEmptySelection}
      disabledKeys={disabledKeys}
      onAction={onAction && ((key) => onAction(String(key)))}
      onSelectionChange={(keys) => {
        if (keys !== 'all') onSelectionChange?.(new Set(Array.from(keys, String)));
      }}
      renderEmptyState={emptyState === undefined ? undefined : () => emptyState}>
      {children}
    </W.ListBox>
  );
});

export type ListBoxItemRef = ComponentRef<typeof W.ListBox.Item>;
const ListBoxItem = forwardRef<ListBoxItemRef, ListBoxItemProps>(function ListBoxItem(
  {
    id,
    children,
    className,
    textValue,
    isDisabled,
    variant,
    onAction,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.ListBox.Item
      {...webProps}
      ref={ref}
      id={id}
      className={className}
      textValue={textValue ?? (isText(children) ? String(children) : undefined)}
      isDisabled={isDisabled}
      variant={variant}
      onAction={onAction}>
      {isText(children) ? <Label>{children}</Label> : children}
    </W.ListBox.Item>
  );
});

function ListBoxItemIndicator({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: ListBoxItemIndicatorProps) {
  return (
    <W.ListBox.ItemIndicator {...webProps} className={className}>
      {children === undefined ? undefined : ({ isSelected }) => (isSelected ? children : null)}
    </W.ListBox.ItemIndicator>
  );
}

function ListBoxItemTitle({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: ListBoxItemTitleProps) {
  return (
    <Label {...webProps} elementType="span" className={className}>
      {children}
    </Label>
  );
}

function ListBoxItemDescription({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: ListBoxItemDescriptionProps) {
  return (
    <Description {...webProps} className={className}>
      {children}
    </Description>
  );
}

export type ListBoxSectionRef = HTMLElement;
const ListBoxSection = forwardRef<ListBoxSectionRef, ListBoxSectionProps>(function ListBoxSection(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.ListBox.Section {...webProps} ref={ref} className={className}>
      {children}
    </W.ListBox.Section>
  );
});

export type ListBoxSectionLabelRef = HTMLElement;
const ListBoxSectionLabel = forwardRef<ListBoxSectionLabelRef, ListBoxSectionLabelProps>(
  function ListBoxSectionLabel({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <Header {...webProps} ref={ref} className={className}>
        {children}
      </Header>
    );
  }
);

export const ListBox = Object.assign(ListBoxRoot, {
  Root: ListBoxRoot,
  Item: ListBoxItem,
  ItemIndicator: ListBoxItemIndicator,
  ItemTitle: ListBoxItemTitle,
  ItemDescription: ListBoxItemDescription,
  Section: ListBoxSection,
  SectionLabel: ListBoxSectionLabel,
});

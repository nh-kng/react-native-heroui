import { forwardRef, type ComponentRef, type ReactNode } from 'react';
import { Separator as SeparatorPrimitive } from 'react-aria-components/Separator';

import type {
  DropdownContentProps,
  DropdownGroupLabelProps,
  DropdownGroupProps,
  DropdownItemDescriptionProps,
  DropdownItemIndicatorProps,
  DropdownItemProps,
  DropdownItemTitleProps,
  DropdownProps,
  DropdownSeparatorProps,
  DropdownSubmenuContentProps,
  DropdownSubmenuProps,
  DropdownSubmenuTriggerProps,
  DropdownTriggerProps,
} from './dropdown.types.js';
import { Description } from '../../primitives/web/components/description/index.js';
import * as W from '../../primitives/web/components/dropdown/index.js';
import { Header } from '../../primitives/web/components/header/index.js';
import { Label } from '../../primitives/web/components/label/index.js';
import { cn, separatorVariants } from '../../styles/web/index.js';

export type * from './dropdown.types.js';

function DropdownRoot({
  children,
  isOpen,
  defaultOpen,
  onOpenChange,
  webProps,
  nativeProps: _nativeProps,
}: DropdownProps) {
  return (
    <W.Dropdown {...webProps} isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children}
    </W.Dropdown>
  );
}

/** React Aria's menu trigger supplies press and expansion props to the pressable child. */
function DropdownTrigger({ children }: DropdownTriggerProps) {
  return children;
}

const isText = (children: ReactNode): children is string | number =>
  typeof children === 'string' || typeof children === 'number';

function itemContent(children: ReactNode) {
  return isText(children) ? <Label>{children}</Label> : children;
}

export type DropdownContentRef = ComponentRef<typeof W.Dropdown.Popover>;
const DropdownContent = forwardRef<DropdownContentRef, DropdownContentProps>(
  function DropdownContent(
    {
      children,
      className,
      placement = 'bottom',
      align = 'start',
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const crossAlign =
      placement === 'left' || placement === 'right'
        ? ({ start: 'top', center: undefined, end: 'bottom' } as const)[align]
        : undefined;
    const resolvedPlacement =
      placement === 'left' || placement === 'right'
        ? crossAlign
          ? (`${placement} ${crossAlign}` as const)
          : placement
        : align === 'center'
          ? placement
          : (`${placement} ${align}` as const);
    return (
      <W.Dropdown.Popover
        {...webProps?.popover}
        ref={ref}
        className={className}
        placement={resolvedPlacement}>
        <W.Dropdown.Menu {...webProps?.menu} aria-label={accessibilityLabel}>
          {children}
        </W.Dropdown.Menu>
      </W.Dropdown.Popover>
    );
  }
);

export type DropdownGroupRef = ComponentRef<typeof W.Dropdown.Section>;
const DropdownGroup = forwardRef<DropdownGroupRef, DropdownGroupProps>(function DropdownGroup(
  {
    children,
    className,
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    disallowEmptySelection,
    shouldCloseOnSelect,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Dropdown.Section
      {...webProps}
      ref={ref}
      className={className}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      disallowEmptySelection={disallowEmptySelection}
      shouldCloseOnSelect={shouldCloseOnSelect}
      onSelectionChange={(keys) => {
        if (keys !== 'all') onSelectionChange?.(new Set(Array.from(keys, String)));
      }}>
      {children}
    </W.Dropdown.Section>
  );
});

export type DropdownGroupLabelRef = HTMLElement;
const DropdownGroupLabel = forwardRef<DropdownGroupLabelRef, DropdownGroupLabelProps>(
  function DropdownGroupLabel({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <Header {...webProps} ref={ref} className={className}>
        {children}
      </Header>
    );
  }
);

export type DropdownItemRef = ComponentRef<typeof W.Dropdown.Item>;
const DropdownItem = forwardRef<DropdownItemRef, DropdownItemProps>(function DropdownItem(
  {
    id,
    children,
    className,
    textValue,
    isDisabled,
    variant,
    shouldCloseOnSelect,
    onAction,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Dropdown.Item
      {...webProps}
      ref={ref}
      id={id}
      className={className}
      textValue={textValue ?? (isText(children) ? String(children) : undefined)}
      isDisabled={isDisabled}
      variant={variant}
      shouldCloseOnSelect={shouldCloseOnSelect}
      onAction={onAction}>
      {itemContent(children)}
    </W.Dropdown.Item>
  );
});

function DropdownItemIndicator({
  children,
  className,
  type,
  webProps,
  nativeProps: _nativeProps,
}: DropdownItemIndicatorProps) {
  return (
    <W.Dropdown.ItemIndicator {...webProps} className={className} type={type}>
      {children}
    </W.Dropdown.ItemIndicator>
  );
}

function DropdownItemTitle({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: DropdownItemTitleProps) {
  return (
    <Label {...webProps} elementType="span" className={className}>
      {children}
    </Label>
  );
}

function DropdownItemDescription({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: DropdownItemDescriptionProps) {
  return (
    <Description {...webProps} className={className}>
      {children}
    </Description>
  );
}

function DropdownSeparator({ className, webProps }: DropdownSeparatorProps) {
  return (
    <SeparatorPrimitive
      {...webProps}
      data-slot="separator"
      className={cn(separatorVariants(), className)}
    />
  );
}

function DropdownSubmenu({ children, webProps }: DropdownSubmenuProps) {
  const [trigger, content] = children;
  return (
    <W.Dropdown.SubmenuTrigger {...webProps}>
      {trigger}
      {content}
    </W.Dropdown.SubmenuTrigger>
  );
}

const DropdownSubmenuTrigger = forwardRef<DropdownItemRef, DropdownSubmenuTriggerProps>(
  function DropdownSubmenuTrigger(
    { id, children, className, textValue, isDisabled, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.Dropdown.Item
        {...webProps}
        ref={ref}
        id={id}
        className={className}
        textValue={textValue ?? (isText(children) ? String(children) : undefined)}
        isDisabled={isDisabled}>
        {itemContent(children)}
        <W.Dropdown.SubmenuIndicator />
      </W.Dropdown.Item>
    );
  }
);

const DropdownSubmenuContent = forwardRef<DropdownContentRef, DropdownSubmenuContentProps>(
  function DropdownSubmenuContent(
    { children, className, accessibilityLabel, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.Dropdown.Popover {...webProps?.popover} ref={ref} className={className}>
        <W.Dropdown.Menu {...webProps?.menu} aria-label={accessibilityLabel}>
          {children}
        </W.Dropdown.Menu>
      </W.Dropdown.Popover>
    );
  }
);

export const Dropdown = Object.assign(DropdownRoot, {
  Root: DropdownRoot,
  Trigger: DropdownTrigger,
  Content: DropdownContent,
  Group: DropdownGroup,
  GroupLabel: DropdownGroupLabel,
  Item: DropdownItem,
  ItemIndicator: DropdownItemIndicator,
  ItemTitle: DropdownItemTitle,
  ItemDescription: DropdownItemDescription,
  Separator: DropdownSeparator,
  Submenu: DropdownSubmenu,
  SubmenuTrigger: DropdownSubmenuTrigger,
  SubmenuContent: DropdownSubmenuContent,
});

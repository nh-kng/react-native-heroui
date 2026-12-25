import { forwardRef, type ComponentRef, type ReactNode } from 'react';
import { View } from 'react-native';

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
import { Menu } from '../../primitives/native/components/menu/index.js';
import { SubMenu } from '../../primitives/native/components/sub-menu/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './dropdown.types.js';

// Metrics of the pinned React menu-item CSS.
const ITEM = 'min-h-9 gap-3 px-2.5 py-1.5';
const ITEM_TEXT = 'shrink grow text-sm font-medium text-foreground';

function DropdownRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  nativeProps,
}: DropdownProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  return (
    <Menu {...nativeProps} presentation="popover" isOpen={open} onOpenChange={setOpen}>
      {children}
    </Menu>
  );
}

function DropdownTrigger({ children }: DropdownTriggerProps) {
  return <Menu.Trigger asChild>{children}</Menu.Trigger>;
}

const isText = (children: ReactNode): children is string | number =>
  typeof children === 'string' || typeof children === 'number';

export type DropdownContentRef = RNViewRef;
const DropdownContent = forwardRef<DropdownContentRef, DropdownContentProps>(
  function DropdownContent(
    { children, className, placement = 'bottom', align = 'start', accessibilityLabel, nativeProps },
    ref
  ) {
    return (
      <Menu.Portal {...nativeProps?.portal}>
        <Menu.Overlay {...nativeProps?.overlay} />
        <Menu.Content
          {...nativeProps?.content}
          ref={ref}
          presentation="popover"
          placement={placement}
          align={align}
          accessibilityLabel={accessibilityLabel}
          className={cn('min-w-55 gap-0.5 p-1.5', className)}>
          {children}
        </Menu.Content>
      </Menu.Portal>
    );
  }
);

export type DropdownGroupRef = ComponentRef<typeof Menu.Group>;
const DropdownGroup = forwardRef<DropdownGroupRef, DropdownGroupProps>(function DropdownGroup(
  {
    children,
    className,
    selectionMode = 'none',
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    disallowEmptySelection,
    shouldCloseOnSelect,
    nativeProps,
  },
  ref
) {
  return (
    <Menu.Group
      {...nativeProps}
      ref={ref}
      className={className}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      disallowEmptySelection={disallowEmptySelection}
      shouldCloseOnSelect={shouldCloseOnSelect}
      onSelectionChange={(keys) => onSelectionChange?.(new Set(Array.from(keys, String)))}>
      {children}
    </Menu.Group>
  );
});

export type DropdownGroupLabelRef = ComponentRef<typeof Menu.Label>;
const DropdownGroupLabel = forwardRef<DropdownGroupLabelRef, DropdownGroupLabelProps>(
  function DropdownGroupLabel({ children, className, nativeProps }, ref) {
    return (
      <Menu.Label
        {...nativeProps}
        ref={ref}
        className={cn('ms-0 px-2 pt-1.5 pb-1 text-xs', className)}>
        {children}
      </Menu.Label>
    );
  }
);

export type DropdownItemRef = ComponentRef<typeof Menu.Item>;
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
    nativeProps,
  },
  ref
) {
  return (
    <Menu.Item
      {...nativeProps}
      ref={ref}
      id={id}
      accessibilityLabel={textValue}
      isDisabled={isDisabled}
      variant={variant}
      shouldCloseOnSelect={shouldCloseOnSelect}
      onPress={() => onAction?.()}
      className={cn(ITEM, className)}>
      {isText(children) ? <DropdownItemTitle>{children}</DropdownItemTitle> : children}
    </Menu.Item>
  );
});

function DropdownItemIndicator({
  children,
  className,
  type = 'checkmark',
  nativeProps,
}: DropdownItemIndicatorProps) {
  return (
    <Menu.ItemIndicator
      iconProps={{ size: type === 'dot' ? 8 : 10 }}
      {...nativeProps}
      variant={type}
      className={cn('-ms-0.5 -me-2 size-4', className)}>
      {children}
    </Menu.ItemIndicator>
  );
}

function DropdownItemTitle({ children, className, nativeProps }: DropdownItemTitleProps) {
  return (
    <Menu.ItemTitle {...nativeProps} className={cn('text-sm', className)}>
      {children}
    </Menu.ItemTitle>
  );
}

function DropdownItemDescription({
  children,
  className,
  nativeProps,
}: DropdownItemDescriptionProps) {
  return (
    <HeroText {...nativeProps} className={cn('text-start text-xs text-muted', className)}>
      {children}
    </HeroText>
  );
}

function DropdownSeparator({ className, nativeProps }: DropdownSeparatorProps) {
  return (
    <View
      {...nativeProps}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={cn('h-px w-[94%] self-center bg-separator', className)}
    />
  );
}

function DropdownSubmenu({ children, nativeProps }: DropdownSubmenuProps) {
  return <SubMenu {...nativeProps}>{children}</SubMenu>;
}

const DropdownSubmenuTrigger = forwardRef<
  ComponentRef<typeof SubMenu.Trigger>,
  DropdownSubmenuTriggerProps
>(function DropdownSubmenuTrigger(
  { children, className, textValue, isDisabled, nativeProps },
  ref
) {
  return (
    <SubMenu.Trigger
      {...nativeProps}
      ref={ref}
      textValue={textValue ?? (isText(children) ? String(children) : '')}
      isDisabled={isDisabled}
      className={cn(ITEM, className)}>
      {isText(children) ? <HeroText className={ITEM_TEXT}>{children}</HeroText> : children}
      <SubMenu.TriggerIndicator iconProps={{ size: 12 }} className="ms-auto" />
    </SubMenu.Trigger>
  );
});

const DropdownSubmenuContent = forwardRef<
  ComponentRef<typeof SubMenu.Content>,
  DropdownSubmenuContentProps
>(function DropdownSubmenuContent({ children, className, accessibilityLabel, nativeProps }, ref) {
  return (
    <SubMenu.Content
      {...nativeProps}
      ref={ref}
      accessibilityLabel={accessibilityLabel}
      className={cn('gap-0.5 pb-1.5', className)}>
      {children}
    </SubMenu.Content>
  );
});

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

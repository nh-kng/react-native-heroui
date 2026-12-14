import { forwardRef, type ComponentRef } from 'react';

import type {
  ListGroupItemContentProps,
  ListGroupItemDescriptionProps,
  ListGroupItemPrefixProps,
  ListGroupItemProps,
  ListGroupItemSuffixProps,
  ListGroupItemTitleProps,
  ListGroupProps,
} from './list-group.types.js';
import { ListGroup as N } from '../../primitives/native/components/list-group/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';

export type * from './list-group.types.js';

export type ListGroupRootRef = ComponentRef<typeof N>;
const ListGroupRoot = forwardRef<ListGroupRootRef, ListGroupProps>(function ListGroup(
  { children, className, variant, nativeProps },
  ref
) {
  return (
    <N {...nativeProps} ref={ref} variant={variant} className={cn('overflow-hidden', className)}>
      {children}
    </N>
  );
});

export type ListGroupItemRef = ComponentRef<typeof N.Item>;
const ListGroupItem = forwardRef<ListGroupItemRef, ListGroupItemProps>(function ListGroupItem(
  { children, className, onPress, isDisabled = false, accessibilityLabel, nativeProps },
  ref
) {
  return (
    <N.Item
      {...nativeProps}
      ref={ref}
      accessible={onPress !== undefined}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled || !onPress}
      onPress={() => onPress?.()}
      className={cn(onPress && 'active:opacity-70', isDisabled && 'opacity-disabled', className)}>
      {children}
    </N.Item>
  );
});

export type ListGroupItemPrefixRef = ComponentRef<typeof N.ItemPrefix>;
const ListGroupItemPrefix = forwardRef<ListGroupItemPrefixRef, ListGroupItemPrefixProps>(
  function ListGroupItemPrefix({ children, className, nativeProps }, ref) {
    return (
      <N.ItemPrefix {...nativeProps} ref={ref} className={className}>
        {children}
      </N.ItemPrefix>
    );
  }
);

export type ListGroupItemContentRef = ComponentRef<typeof N.ItemContent>;
const ListGroupItemContent = forwardRef<ListGroupItemContentRef, ListGroupItemContentProps>(
  function ListGroupItemContent({ children, className, nativeProps }, ref) {
    return (
      <N.ItemContent {...nativeProps} ref={ref} className={className}>
        {children}
      </N.ItemContent>
    );
  }
);

export type ListGroupItemTitleRef = ComponentRef<typeof N.ItemTitle>;
const ListGroupItemTitle = forwardRef<ListGroupItemTitleRef, ListGroupItemTitleProps>(
  function ListGroupItemTitle({ children, className, nativeProps }, ref) {
    return (
      <N.ItemTitle {...nativeProps} ref={ref} className={className}>
        {children}
      </N.ItemTitle>
    );
  }
);

export type ListGroupItemDescriptionRef = ComponentRef<typeof N.ItemDescription>;
const ListGroupItemDescription = forwardRef<
  ListGroupItemDescriptionRef,
  ListGroupItemDescriptionProps
>(function ListGroupItemDescription({ children, className, nativeProps }, ref) {
  return (
    <N.ItemDescription {...nativeProps} ref={ref} className={className}>
      {children}
    </N.ItemDescription>
  );
});

export type ListGroupItemSuffixRef = ComponentRef<typeof N.ItemSuffix>;
const ListGroupItemSuffix = forwardRef<ListGroupItemSuffixRef, ListGroupItemSuffixProps>(
  function ListGroupItemSuffix({ children, className, nativeProps }, ref) {
    return (
      <N.ItemSuffix {...nativeProps} ref={ref} className={className}>
        {children}
      </N.ItemSuffix>
    );
  }
);

export const ListGroup = Object.assign(ListGroupRoot, {
  Root: ListGroupRoot,
  Item: ListGroupItem,
  ItemPrefix: ListGroupItemPrefix,
  ItemContent: ListGroupItemContent,
  ItemTitle: ListGroupItemTitle,
  ItemDescription: ListGroupItemDescription,
  ItemSuffix: ListGroupItemSuffix,
});

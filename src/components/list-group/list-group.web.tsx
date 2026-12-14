import { forwardRef } from 'react';
import { mergeProps, useButton, useFocusRing, useObjectRef } from 'react-aria';

import type {
  ListGroupItemContentProps,
  ListGroupItemDescriptionProps,
  ListGroupItemPrefixProps,
  ListGroupItemProps,
  ListGroupItemSuffixProps,
  ListGroupItemTitleProps,
  ListGroupProps,
} from './list-group.types.js';
import { IconChevronRight } from '../../primitives/web/components/icons.js';
import * as W from '../../primitives/web/components/surface/index.js';
import { cn } from '../../styles/web/index.js';

export type * from './list-group.types.js';

const ITEM = 'flex flex-row items-center gap-3 p-4 outline-none';

export type ListGroupRootRef = HTMLDivElement;
const ListGroupRoot = forwardRef<ListGroupRootRef, ListGroupProps>(function ListGroup(
  { children, className, variant = 'default', webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Surface.Root<'div'>
      {...webProps}
      ref={ref}
      variant={variant}
      className={cn('overflow-hidden rounded-3xl p-0', className)}>
      {children}
    </W.Surface.Root>
  );
});

export type ListGroupItemRef = HTMLDivElement;

const PressableItem = forwardRef<ListGroupItemRef, ListGroupItemProps>(function PressableItem(
  { children, className, onPress, isDisabled, accessibilityLabel, webProps },
  forwardedRef
) {
  const ref = useObjectRef(forwardedRef);
  // A div button keeps block content such as titles and descriptions valid.
  const { buttonProps, isPressed } = useButton(
    {
      elementType: 'div',
      onPress: () => onPress?.(),
      isDisabled,
      'aria-label': accessibilityLabel,
    },
    ref
  );
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <div
      {...mergeProps(webProps ?? {}, buttonProps, focusProps)}
      ref={ref}
      className={cn(
        ITEM,
        'cursor-(--cursor-interactive) transition-opacity select-none motion-reduce:transition-none',
        isPressed && 'opacity-70',
        isFocusVisible && 'ring-2 ring-focus ring-inset',
        isDisabled && 'status-disabled',
        className
      )}>
      {children}
    </div>
  );
});

const ListGroupItem = forwardRef<ListGroupItemRef, ListGroupItemProps>(
  function ListGroupItem(props, ref) {
    if (props.onPress) return <PressableItem {...props} ref={ref} />;
    const { children, className, isDisabled, accessibilityLabel, webProps } = props;
    return (
      <div
        {...webProps}
        ref={ref}
        aria-label={accessibilityLabel}
        aria-disabled={isDisabled || undefined}
        className={cn(ITEM, isDisabled && 'status-disabled', className)}>
        {children}
      </div>
    );
  }
);

export type ListGroupItemPrefixRef = HTMLDivElement;
const ListGroupItemPrefix = forwardRef<ListGroupItemPrefixRef, ListGroupItemPrefixProps>(
  function ListGroupItemPrefix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <div {...webProps} ref={ref} className={cn('shrink-0', className)}>
        {children}
      </div>
    );
  }
);

export type ListGroupItemContentRef = HTMLDivElement;
const ListGroupItemContent = forwardRef<ListGroupItemContentRef, ListGroupItemContentProps>(
  function ListGroupItemContent({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <div {...webProps} ref={ref} className={cn('min-w-0 flex-1', className)}>
        {children}
      </div>
    );
  }
);

export type ListGroupItemTitleRef = HTMLDivElement;
const ListGroupItemTitle = forwardRef<ListGroupItemTitleRef, ListGroupItemTitleProps>(
  function ListGroupItemTitle({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <div
        {...webProps}
        ref={ref}
        className={cn('text-start text-base font-medium text-foreground', className)}>
        {children}
      </div>
    );
  }
);

export type ListGroupItemDescriptionRef = HTMLDivElement;
const ListGroupItemDescription = forwardRef<
  ListGroupItemDescriptionRef,
  ListGroupItemDescriptionProps
>(function ListGroupItemDescription(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <div {...webProps} ref={ref} className={cn('text-start text-sm text-muted', className)}>
      {children}
    </div>
  );
});

export type ListGroupItemSuffixRef = HTMLDivElement;
const ListGroupItemSuffix = forwardRef<ListGroupItemSuffixRef, ListGroupItemSuffixProps>(
  function ListGroupItemSuffix({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <div {...webProps} ref={ref} className={cn('shrink-0 text-muted', className)}>
        {children ?? <IconChevronRight className="rtl:rotate-180" />}
      </div>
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

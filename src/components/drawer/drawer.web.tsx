import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  DrawerProps,
  DrawerBodyProps,
  DrawerCloseProps,
  DrawerCloseTriggerProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerHandleProps,
  DrawerHeaderProps,
  DrawerTitleProps,
  DrawerTriggerProps,
} from './drawer.types.js';
import * as W from '../../primitives/web/components/drawer/index.js';
import { cn } from '../../styles/web/index.js';
import { withPressHandler } from '../shared/press-handler.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './drawer.types.js';

const CloseContext = createContext<(() => void) | null>(null);

function DrawerRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  webProps,
}: DrawerProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  return (
    <CloseContext value={() => setOpen(false)}>
      <W.Drawer {...webProps} isOpen={open} onOpenChange={setOpen}>
        {children}
      </W.Drawer>
    </CloseContext>
  );
}

/** React Aria's dialog trigger supplies press and expansion props to the pressable child. */
function DrawerTrigger({ children }: DrawerTriggerProps) {
  return children;
}

export type DrawerContentRef = HTMLElement;
const DrawerContent = forwardRef<DrawerContentRef, DrawerContentProps>(function DrawerContent(
  {
    children,
    className,
    placement,
    isDismissable = true,
    variant,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Drawer.Backdrop
      {...webProps?.backdrop}
      variant={variant}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={!isDismissable}>
      <W.Drawer.Content {...webProps?.content} placement={placement}>
        <W.Drawer.Dialog
          {...webProps?.dialog}
          ref={ref}
          className={className}
          aria-label={accessibilityLabel}>
          {children}
        </W.Drawer.Dialog>
      </W.Drawer.Content>
    </W.Drawer.Backdrop>
  );
});

export type DrawerHandleRef = ComponentRef<typeof W.Drawer.Handle<'div'>>;
const DrawerHandle = forwardRef<DrawerHandleRef, DrawerHandleProps>(function DrawerHandle(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Drawer.Handle<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type DrawerHeaderRef = ComponentRef<typeof W.Drawer.Header<'div'>>;
const DrawerHeader = forwardRef<DrawerHeaderRef, DrawerHeaderProps>(function DrawerHeader(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Drawer.Header<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type DrawerBodyRef = ComponentRef<typeof W.Drawer.Body<'div'>>;
const DrawerBody = forwardRef<DrawerBodyRef, DrawerBodyProps>(function DrawerBody(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Drawer.Body<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type DrawerFooterRef = ComponentRef<typeof W.Drawer.Footer<'div'>>;
const DrawerFooter = forwardRef<DrawerFooterRef, DrawerFooterProps>(function DrawerFooter(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Drawer.Footer<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type DrawerTitleRef = ComponentRef<typeof W.Drawer.Heading>;
const DrawerTitle = forwardRef<DrawerTitleRef, DrawerTitleProps>(function DrawerTitle(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Drawer.Heading;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type DrawerCloseTriggerRef = ComponentRef<typeof W.Drawer.CloseTrigger>;
const DrawerCloseTrigger = forwardRef<DrawerCloseTriggerRef, DrawerCloseTriggerProps>(
  function DrawerCloseTrigger({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Drawer.CloseTrigger;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type DrawerDescriptionRef = HTMLParagraphElement;
const DrawerDescription = forwardRef<DrawerDescriptionRef, DrawerDescriptionProps>(
  function DrawerDescription({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <p {...webProps} ref={ref} className={cn('text-sm text-muted', className)}>
        {children}
      </p>
    );
  }
);

function DrawerClose({ children }: DrawerCloseProps) {
  const close = useContext(CloseContext);
  if (!close) throw new Error('Drawer.Close must be used within a Drawer');
  return withPressHandler(children, close);
}

export const Drawer = Object.assign(DrawerRoot, {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Content: DrawerContent,
  Handle: DrawerHandle,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Close: DrawerClose,
  CloseTrigger: DrawerCloseTrigger,
});

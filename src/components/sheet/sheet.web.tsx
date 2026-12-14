import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  type ComponentProps,
  type ComponentRef,
  type ReactNode,
} from 'react';

import type {
  SheetProps,
  SheetBodyProps,
  SheetCloseProps,
  SheetCloseTriggerProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHandleProps,
  SheetHeaderProps,
  SheetTitleProps,
  SheetTriggerProps,
} from './sheet.types.js';
import * as W from '../../primitives/web/components/sheet/index.js';
import { cn } from '../../styles/web/index.js';
import { withPressHandler } from '../shared/press-handler.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './sheet.types.js';

type TriggerChildProps = ComponentProps<typeof W.Sheet.Trigger>['children']['props'];

const CloseContext = createContext<(() => void) | null>(null);

function SheetRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  placement,
  isDismissable,
  snapPoints,
  isDetached,
}: SheetProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  return (
    <CloseContext value={() => setOpen(false)}>
      <W.Sheet
        isOpen={open}
        onOpenChange={setOpen}
        placement={placement}
        isDismissable={isDismissable}
        snapPoints={snapPoints}
        isDetached={isDetached}>
        {Children.map(children, markTrigger)}
      </W.Sheet>
    </CloseContext>
  );
}

/** React Aria's sheet trigger supplies press and expansion props to the pressable child. */
function SheetTrigger({ children }: SheetTriggerProps) {
  return children;
}

// The primitive finds its trigger by element type among the direct children.
function markTrigger(child: ReactNode) {
  return isValidElement<TriggerChildProps>(child) && child.type === SheetTrigger ? (
    <W.Sheet.Trigger key={child.key}>{child}</W.Sheet.Trigger>
  ) : (
    child
  );
}

export type SheetContentRef = ComponentRef<typeof W.Sheet.Dialog>;
const SheetContent = forwardRef<SheetContentRef, SheetContentProps>(function SheetContent(
  { children, className, variant, accessibilityLabel, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Sheet.Backdrop {...webProps?.backdrop} variant={variant}>
      <W.Sheet.Content {...webProps?.content}>
        <W.Sheet.Dialog
          {...webProps?.dialog}
          ref={ref}
          className={className}
          aria-label={accessibilityLabel}>
          {children}
        </W.Sheet.Dialog>
      </W.Sheet.Content>
    </W.Sheet.Backdrop>
  );
});

export type SheetHandleRef = ComponentRef<typeof W.Sheet.Handle>;
const SheetHandle = forwardRef<SheetHandleRef, SheetHandleProps>(function SheetHandle(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Sheet.Handle;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type SheetHeaderRef = ComponentRef<typeof W.Sheet.Header>;
const SheetHeader = forwardRef<SheetHeaderRef, SheetHeaderProps>(function SheetHeader(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Sheet.Header;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type SheetBodyRef = ComponentRef<typeof W.Sheet.Body>;
const SheetBody = forwardRef<SheetBodyRef, SheetBodyProps>(function SheetBody(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Sheet.Body;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type SheetFooterRef = ComponentRef<typeof W.Sheet.Footer>;
const SheetFooter = forwardRef<SheetFooterRef, SheetFooterProps>(function SheetFooter(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Sheet.Footer;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type SheetTitleRef = ComponentRef<typeof W.Sheet.Heading>;
const SheetTitle = forwardRef<SheetTitleRef, SheetTitleProps>(function SheetTitle(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Sheet.Heading;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type SheetCloseTriggerRef = ComponentRef<typeof W.Sheet.CloseTrigger>;
const SheetCloseTrigger = forwardRef<SheetCloseTriggerRef, SheetCloseTriggerProps>(
  function SheetCloseTrigger({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Sheet.CloseTrigger;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type SheetDescriptionRef = HTMLParagraphElement;
const SheetDescription = forwardRef<SheetDescriptionRef, SheetDescriptionProps>(
  function SheetDescription({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <p {...webProps} ref={ref} className={cn('text-sm text-muted', className)}>
        {children}
      </p>
    );
  }
);

function SheetClose({ children }: SheetCloseProps) {
  const close = useContext(CloseContext);
  if (!close) throw new Error('Sheet.Close must be used within a Sheet');
  return withPressHandler(children, close);
}

export const Sheet = Object.assign(SheetRoot, {
  Root: SheetRoot,
  Trigger: SheetTrigger,
  Content: SheetContent,
  Handle: SheetHandle,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Body: SheetBody,
  Footer: SheetFooter,
  Close: SheetClose,
  CloseTrigger: SheetCloseTrigger,
});

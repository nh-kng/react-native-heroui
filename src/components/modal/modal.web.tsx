import { createContext, forwardRef, useContext, useId, useState, type ComponentRef } from 'react';

import type {
  ModalProps,
  ModalBodyProps,
  ModalCloseProps,
  ModalCloseTriggerProps,
  ModalContentProps,
  ModalDescriptionProps,
  ModalFooterProps,
  ModalHeaderProps,
  ModalIconProps,
  ModalTitleProps,
  ModalTriggerProps,
} from './modal.types.js';
import * as W from '../../primitives/web/components/modal/index.js';
import { useIsomorphicLayoutEffect } from '../../primitives/web/hooks/use-isomorphic-layout-effect.js';
import { cn } from '../../styles/web/index.js';
import { withPressHandler } from '../shared/press-handler.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './modal.types.js';

interface ModalContext {
  close: () => void;
  descriptionId: string;
  hasDescription: boolean;
  setHasDescription: (value: boolean) => void;
}
const Context = createContext<ModalContext | null>(null);

function useModalContext() {
  const context = useContext(Context);
  if (!context) throw new Error('Modal parts must be used within a Modal');
  return context;
}

function ModalRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  webProps,
  nativeProps: _nativeProps,
}: ModalProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  const descriptionId = useId();
  const [hasDescription, setHasDescription] = useState(false);
  const context = { close: () => setOpen(false), descriptionId, hasDescription, setHasDescription };
  return (
    <Context value={context}>
      <W.Modal {...webProps} isOpen={open} onOpenChange={setOpen}>
        {children}
      </W.Modal>
    </Context>
  );
}

/** React Aria's dialog trigger supplies press and expansion props to the pressable child. */
function ModalTrigger({ children }: ModalTriggerProps) {
  return children;
}

export type ModalContentRef = HTMLElement;
const ModalContent = forwardRef<ModalContentRef, ModalContentProps>(function ModalContent(
  {
    children,
    className,
    size,
    placement,
    variant,
    isDismissable = true,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const { descriptionId, hasDescription } = useModalContext();
  return (
    <W.Modal.Backdrop
      {...webProps?.backdrop}
      variant={variant}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={!isDismissable}>
      <W.Modal.Container {...webProps?.container} size={size} placement={placement}>
        <W.Modal.Dialog
          {...webProps?.dialog}
          ref={ref}
          className={className}
          aria-label={accessibilityLabel}
          aria-describedby={
            webProps?.dialog?.['aria-describedby'] ?? (hasDescription ? descriptionId : undefined)
          }>
          {children}
        </W.Modal.Dialog>
      </W.Modal.Container>
    </W.Modal.Backdrop>
  );
});

export type ModalHeaderRef = ComponentRef<typeof W.Modal.Header<'div'>>;
const ModalHeader = forwardRef<ModalHeaderRef, ModalHeaderProps>(function ModalHeader(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Modal.Header<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type ModalBodyRef = ComponentRef<typeof W.Modal.Body<'div'>>;
const ModalBody = forwardRef<ModalBodyRef, ModalBodyProps>(function ModalBody(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Modal.Body<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type ModalFooterRef = ComponentRef<typeof W.Modal.Footer<'div'>>;
const ModalFooter = forwardRef<ModalFooterRef, ModalFooterProps>(function ModalFooter(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Modal.Footer<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type ModalIconRef = ComponentRef<typeof W.Modal.Icon<'div'>>;
const ModalIcon = forwardRef<ModalIconRef, ModalIconProps>(function ModalIcon(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Modal.Icon<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type ModalTitleRef = ComponentRef<typeof W.Modal.Heading>;
const ModalTitle = forwardRef<ModalTitleRef, ModalTitleProps>(function ModalTitle(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Modal.Heading;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type ModalDescriptionRef = HTMLParagraphElement;
const ModalDescription = forwardRef<ModalDescriptionRef, ModalDescriptionProps>(
  function ModalDescription({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const { descriptionId, setHasDescription } = useModalContext();
    useIsomorphicLayoutEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);
    return (
      <p {...webProps} ref={ref} id={descriptionId} className={cn('text-sm text-muted', className)}>
        {children}
      </p>
    );
  }
);

function ModalClose({ children }: ModalCloseProps) {
  const { close } = useModalContext();
  return withPressHandler(children, close);
}

export type ModalCloseTriggerRef = ComponentRef<typeof W.Modal.CloseTrigger>;
const ModalCloseTrigger = forwardRef<ModalCloseTriggerRef, ModalCloseTriggerProps>(
  function ModalCloseTrigger({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.Modal.CloseTrigger {...webProps} ref={ref} className={className}>
        {children}
      </W.Modal.CloseTrigger>
    );
  }
);

export const Modal = Object.assign(ModalRoot, {
  Root: ModalRoot,
  Trigger: ModalTrigger,
  Content: ModalContent,
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
  Icon: ModalIcon,
  Title: ModalTitle,
  Description: ModalDescription,
  Close: ModalClose,
  CloseTrigger: ModalCloseTrigger,
});

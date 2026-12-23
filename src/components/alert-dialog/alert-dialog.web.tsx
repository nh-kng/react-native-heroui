import { createContext, forwardRef, useContext, useId, useState, type ComponentRef } from 'react';

import type {
  AlertDialogProps,
  AlertDialogBodyProps,
  AlertDialogCloseProps,
  AlertDialogCloseTriggerProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogIconProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
} from './alert-dialog.types.js';
import * as W from '../../primitives/web/components/alert-dialog/index.js';
import { useIsomorphicLayoutEffect } from '../../primitives/web/hooks/use-isomorphic-layout-effect.js';
import { cn } from '../../styles/web/index.js';
import { withPressHandler } from '../shared/press-handler.js';
import { useControllableValue } from '../shared/use-controllable-value.js';
import { resolveWebColor } from '../shared/web-color.js';

export type * from './alert-dialog.types.js';

interface AlertDialogContext {
  close: () => void;
  descriptionId: string;
  hasDescription: boolean;
  setHasDescription: (value: boolean) => void;
}
const Context = createContext<AlertDialogContext | null>(null);

function useAlertDialogContext() {
  const context = useContext(Context);
  if (!context) throw new Error('AlertDialog parts must be used within an AlertDialog');
  return context;
}

function AlertDialogRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  webProps,
  nativeProps: _nativeProps,
}: AlertDialogProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  const descriptionId = useId();
  const [hasDescription, setHasDescription] = useState(false);
  const context = { close: () => setOpen(false), descriptionId, hasDescription, setHasDescription };
  return (
    <Context value={context}>
      <W.AlertDialog {...webProps} isOpen={open} onOpenChange={setOpen}>
        {children}
      </W.AlertDialog>
    </Context>
  );
}

/** React Aria's dialog trigger supplies press and expansion props to the pressable child. */
function AlertDialogTrigger({ children }: AlertDialogTriggerProps) {
  return children;
}

export type AlertDialogContentRef = HTMLElement;
const AlertDialogContent = forwardRef<AlertDialogContentRef, AlertDialogContentProps>(
  function AlertDialogContent(
    {
      children,
      className,
      size,
      placement,
      variant,
      isDismissable = false,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const { descriptionId, hasDescription } = useAlertDialogContext();
    return (
      <W.AlertDialog.Backdrop
        {...webProps?.backdrop}
        variant={variant}
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={!isDismissable}>
        <W.AlertDialog.Container {...webProps?.container} size={size} placement={placement}>
          <W.AlertDialog.Dialog
            {...webProps?.dialog}
            ref={ref}
            className={className}
            aria-label={accessibilityLabel}
            aria-describedby={
              webProps?.dialog?.['aria-describedby'] ?? (hasDescription ? descriptionId : undefined)
            }>
            {children}
          </W.AlertDialog.Dialog>
        </W.AlertDialog.Container>
      </W.AlertDialog.Backdrop>
    );
  }
);

export type AlertDialogHeaderRef = ComponentRef<typeof W.AlertDialog.Header>;
const AlertDialogHeader = forwardRef<AlertDialogHeaderRef, AlertDialogHeaderProps>(
  function AlertDialogHeader({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.AlertDialog.Header;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type AlertDialogBodyRef = ComponentRef<typeof W.AlertDialog.Body>;
const AlertDialogBody = forwardRef<AlertDialogBodyRef, AlertDialogBodyProps>(
  function AlertDialogBody({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.AlertDialog.Body;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type AlertDialogFooterRef = ComponentRef<typeof W.AlertDialog.Footer>;
const AlertDialogFooter = forwardRef<AlertDialogFooterRef, AlertDialogFooterProps>(
  function AlertDialogFooter({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.AlertDialog.Footer;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type AlertDialogIconRef = ComponentRef<typeof W.AlertDialog.Icon<'div'>>;
const AlertDialogIcon = forwardRef<AlertDialogIconRef, AlertDialogIconProps>(
  function AlertDialogIcon(
    { children, className, status, webProps, nativeProps: _nativeProps },
    ref
  ) {
    const Target = W.AlertDialog.Icon<'div'>;
    const web = resolveWebColor('alert-dialog__icon', status, className);
    return (
      <Target {...webProps} ref={ref} className={web.className} status={web.color}>
        {children}
      </Target>
    );
  }
);

export type AlertDialogTitleRef = ComponentRef<typeof W.AlertDialog.Heading>;
const AlertDialogTitle = forwardRef<AlertDialogTitleRef, AlertDialogTitleProps>(
  function AlertDialogTitle({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.AlertDialog.Heading;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type AlertDialogDescriptionRef = HTMLParagraphElement;
const AlertDialogDescription = forwardRef<AlertDialogDescriptionRef, AlertDialogDescriptionProps>(
  function AlertDialogDescription(
    { children, className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    const { descriptionId, setHasDescription } = useAlertDialogContext();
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

function AlertDialogClose({ children }: AlertDialogCloseProps) {
  const { close } = useAlertDialogContext();
  return withPressHandler(children, close);
}

export type AlertDialogCloseTriggerRef = ComponentRef<typeof W.AlertDialog.CloseTrigger>;
const AlertDialogCloseTrigger = forwardRef<
  AlertDialogCloseTriggerRef,
  AlertDialogCloseTriggerProps
>(function AlertDialogCloseTrigger(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.AlertDialog.CloseTrigger {...webProps} ref={ref} className={className}>
      {children}
    </W.AlertDialog.CloseTrigger>
  );
});

export const AlertDialog = Object.assign(AlertDialogRoot, {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Content: AlertDialogContent,
  Header: AlertDialogHeader,
  Body: AlertDialogBody,
  Footer: AlertDialogFooter,
  Icon: AlertDialogIcon,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Close: AlertDialogClose,
  CloseTrigger: AlertDialogCloseTrigger,
});

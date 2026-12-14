import { forwardRef, type ComponentRef } from 'react';

import type { TooltipContentProps, TooltipProps, TooltipTriggerProps } from './tooltip.types.js';
import * as W from '../../primitives/web/components/tooltip/index.js';

export type * from './tooltip.types.js';

function TooltipRoot({
  children,
  isOpen,
  defaultOpen,
  onOpenChange,
  isDisabled,
  delay,
  closeDelay,
  webProps,
  nativeProps: _nativeProps,
}: TooltipProps) {
  return (
    <W.Tooltip
      {...webProps}
      isOpen={isOpen}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      isDisabled={isDisabled}
      delay={delay}
      closeDelay={closeDelay}>
      {children}
    </W.Tooltip>
  );
}

/** React Aria's tooltip trigger supplies hover and focus props to the focusable child. */
function TooltipTrigger({ children }: TooltipTriggerProps) {
  return children;
}

export type TooltipContentRef = ComponentRef<typeof W.Tooltip.Content>;
const TooltipContent = forwardRef<TooltipContentRef, TooltipContentProps>(function TooltipContent(
  {
    children,
    className,
    placement = 'top',
    showArrow = false,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Tooltip.Content
      {...webProps}
      ref={ref}
      className={className}
      placement={placement}
      showArrow={showArrow}>
      {showArrow && <W.Tooltip.Arrow />}
      {children}
    </W.Tooltip.Content>
  );
});

export const Tooltip = Object.assign(TooltipRoot, {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
});

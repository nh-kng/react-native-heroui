import type { ComponentProps, ReactElement, ReactNode } from 'react';

import type * as N from '../../primitives/native/components/popover/index.js';
import type * as W from '../../primitives/web/components/tooltip/index.js';
import type { PlatformOptions } from '../shared/platform-options.js';

type OpenProps = 'isOpen' | 'defaultOpen' | 'isDefaultOpen' | 'onOpenChange' | 'isDisabled';

export interface TooltipProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  isDisabled?: boolean;
  /** Milliseconds of hover on web, or of press on native, before opening. */
  delay?: number;
  /** Milliseconds the tooltip stays after hover or press ends. */
  closeDelay?: number;
  webProps?: PlatformOptions<ComponentProps<typeof W.Tooltip>, OpenProps | 'delay' | 'closeDelay'>;
  nativeProps?: PlatformOptions<ComponentProps<typeof N.Popover>, OpenProps | 'presentation'>;
}

export interface TooltipTriggerProps {
  /** One focusable element, such as Button. */
  children: ReactElement;
}

export interface TooltipContentProps {
  children?: ReactNode;
  className?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  showArrow?: boolean;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Tooltip.Content>,
    OpenProps | 'placement' | 'showArrow'
  >;
  nativeProps?: PlatformOptions<
    Extract<ComponentProps<typeof N.Popover.Content>, { presentation: 'popover' }>,
    'presentation' | 'placement'
  >;
}

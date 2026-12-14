import type { ComponentProps, ReactNode } from 'react';

import type * as W from '../../primitives/web/components/form/index.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';
import type { PressableElement } from '../shared/press-handler.js';

export interface FormProps {
  children?: ReactNode;
  className?: string;
  /** Runs on Submit. On web it also runs for Enter and only after native validation passes. */
  onSubmit?: () => void;
  accessibilityLabel?: string;
  /** A webProps.onSubmit handler runs first and receives the form event. */
  webProps?: PlatformOptions<ComponentProps<typeof W.Form>, 'aria-label'>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
}

export interface FormSubmitProps {
  /** One pressable element that submits the form after its own press handler. */
  children: PressableElement;
}

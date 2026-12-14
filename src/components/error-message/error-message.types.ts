import type { ComponentProps, ReactNode } from 'react';

import type { PlatformOptions, TextOptions } from '../shared/platform-options.js';

export interface ErrorMessageProps {
  /** Shown whenever it is rendered. Use FieldError for text tied to a field's invalid state. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'span'>, 'slot'>;
  nativeProps?: TextOptions;
}

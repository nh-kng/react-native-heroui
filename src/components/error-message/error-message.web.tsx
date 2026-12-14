import { forwardRef } from 'react';

import type { ErrorMessageProps } from './error-message.types.js';
import { ErrorMessage as W } from '../../primitives/web/components/error-message/index.js';
import { useHasTextSlot } from '../../primitives/web/utils/use-has-text-slot.js';
import { errorMessageVariants } from '../../styles/web/index.js';

export type * from './error-message.types.js';

export type ErrorMessageRootRef = HTMLElement;
const ErrorMessageRoot = forwardRef<ErrorMessageRootRef, ErrorMessageProps>(function ErrorMessage(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  // Inside a field React Aria links the message; elsewhere it is plain text, as on native.
  if (useHasTextSlot('errorMessage')) {
    return (
      <W {...webProps} ref={ref} className={className}>
        {children}
      </W>
    );
  }
  return (
    <span {...webProps} ref={ref} className={errorMessageVariants({ className })}>
      {children}
    </span>
  );
});

export const ErrorMessage = Object.assign(ErrorMessageRoot, { Root: ErrorMessageRoot });

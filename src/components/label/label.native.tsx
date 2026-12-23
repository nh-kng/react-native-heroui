import type { ComponentRef, ForwardRefExoticComponent, RefAttributes } from 'react';
import { Children, forwardRef } from 'react';

import type { LabelProps } from './label.types.js';
import { Label as NativeLabel } from '../../primitives/native/components/label/index.js';
export type { LabelNativeProps, LabelProps, LabelWebProps } from './label.types.js';

export type LabelRef = ComponentRef<typeof NativeLabel>;

const LabelRoot: ForwardRefExoticComponent<LabelProps & RefAttributes<LabelRef>> = forwardRef<
  LabelRef,
  LabelProps
>(function LabelRoot(
  { children, className, isDisabled, isInvalid, isRequired, nativeProps, webProps: _webProps },
  ref
) {
  // A label without its own press handler must not swallow presses meant for the control around it.
  const isPressable = Boolean(
    nativeProps?.onPress ||
    nativeProps?.onPressIn ||
    nativeProps?.onPressOut ||
    nativeProps?.onLongPress
  );
  const isText = Children.toArray(children).every(
    (child) => typeof child === 'string' || typeof child === 'number'
  );
  return (
    <NativeLabel
      pointerEvents={isText && !isPressable ? 'none' : undefined}
      {...nativeProps}
      ref={ref}
      className={className}
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isRequired={isRequired}>
      {children}
    </NativeLabel>
  );
});

LabelRoot.displayName = 'Label';

type LabelComponent = typeof LabelRoot & { Root: typeof LabelRoot };

export const Label: LabelComponent = Object.assign(LabelRoot, { Root: LabelRoot });

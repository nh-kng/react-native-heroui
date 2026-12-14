import { createContext, forwardRef, useContext } from 'react';
import { useObjectRef } from 'react-aria';

import type { FormProps, FormSubmitProps } from './form.types.js';
import * as W from '../../primitives/web/components/form/index.js';
import { withPressHandler } from '../shared/press-handler.js';

export type * from './form.types.js';

const SubmitContext = createContext<(() => void) | null>(null);

export type FormRootRef = HTMLFormElement;
const FormRoot = forwardRef<FormRootRef, FormProps>(function Form(
  { children, className, onSubmit, accessibilityLabel, webProps, nativeProps: _nativeProps },
  forwardedRef
) {
  const ref = useObjectRef(forwardedRef);
  return (
    <SubmitContext value={() => ref.current?.requestSubmit()}>
      <W.Form
        {...webProps}
        ref={ref}
        className={className}
        aria-label={accessibilityLabel}
        onSubmit={(event) => {
          webProps?.onSubmit?.(event);
          if (!onSubmit) return;
          event.preventDefault();
          onSubmit();
        }}>
        {children}
      </W.Form>
    </SubmitContext>
  );
});

function FormSubmit({ children }: FormSubmitProps) {
  const submit = useContext(SubmitContext);
  if (!submit) throw new Error('Form.Submit must be used within a Form');
  return withPressHandler(children, submit);
}

export const Form = Object.assign(FormRoot, { Root: FormRoot, Submit: FormSubmit });

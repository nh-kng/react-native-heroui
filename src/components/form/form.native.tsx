import { createContext, forwardRef, useContext } from 'react';
import { Keyboard, View } from 'react-native';

import type { FormProps, FormSubmitProps } from './form.types.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { withPressHandler } from '../shared/press-handler.js';

export type * from './form.types.js';
export type FormRootRef = RNViewRef;

const SubmitContext = createContext<(() => void) | null>(null);

const FormRoot = forwardRef<FormRootRef, FormProps>(function Form(
  { children, className, onSubmit, accessibilityLabel, nativeProps },
  ref
) {
  const submit = () => {
    Keyboard.dismiss();
    onSubmit?.();
  };
  return (
    <SubmitContext value={submit}>
      <View
        {...nativeProps}
        ref={ref}
        accessibilityLabel={accessibilityLabel}
        className={className}>
        {children}
      </View>
    </SubmitContext>
  );
});

function FormSubmit({ children }: FormSubmitProps) {
  const submit = useContext(SubmitContext);
  if (!submit) throw new Error('Form.Submit must be used within a Form');
  return withPressHandler(children, submit);
}

export const Form = Object.assign(FormRoot, { Root: FormRoot, Submit: FormSubmit });

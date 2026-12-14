import { createContext, forwardRef, useContext, useId, useRef, type MouseEvent } from 'react';
import { FieldErrorContext, LabelContext, Provider, TextContext } from 'react-aria-components';

import type { ControlFieldIndicatorProps, ControlFieldProps } from './control-field.types.js';
import * as C from '../../primitives/web/components/checkbox/index.js';
import * as S from '../../primitives/web/components/switch/index.js';
import { cn } from '../../styles/web/index.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './control-field.types.js';

interface ControlFieldContextValue {
  control: 'checkbox' | 'switch';
  isSelected: boolean;
  setSelected: (isSelected: boolean) => void;
  isDisabled: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  labelId: string;
  descriptionId: string;
  errorId: string;
}
const Context = createContext<ControlFieldContextValue | null>(null);

export type ControlFieldRootRef = HTMLDivElement;
const ControlFieldRoot = forwardRef<ControlFieldRootRef, ControlFieldProps>(function ControlField(
  {
    children,
    className,
    control = 'switch',
    isSelected,
    defaultSelected = false,
    onSelectedChange,
    isDisabled = false,
    isInvalid = false,
    isRequired = false,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const [selected, setSelected] = useControllableValue(
    isSelected,
    defaultSelected,
    onSelectedChange
  );
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const context = {
    control,
    isSelected: selected,
    setSelected,
    isDisabled,
    isInvalid,
    isRequired,
    inputRef,
    labelId: `${id}-label`,
    descriptionId: `${id}-description`,
    errorId: `${id}-error`,
  };
  // The input owns the role, name, and keyboard behavior; the row only widens its pointer target.
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isDisabled || !(event.target instanceof Element)) return;
    if (event.target.closest('a, button, input, label, select, textarea')) return;
    inputRef.current?.click();
    inputRef.current?.focus();
  };
  return (
    <Context value={context}>
      <Provider
        values={[
          [LabelContext, { id: context.labelId, elementType: 'span' }],
          [
            TextContext,
            {
              slots: {
                description: { id: context.descriptionId },
                errorMessage: { id: context.errorId },
              },
            },
          ],
          [
            FieldErrorContext,
            {
              isInvalid,
              validationErrors: [],
              validationDetails: { ...VALID, customError: isInvalid, valid: !isInvalid },
            },
          ],
        ]}>
        <div
          {...webProps}
          ref={ref}
          data-slot="control-field"
          data-disabled={isDisabled || undefined}
          data-invalid={isInvalid || undefined}
          data-selected={selected || undefined}
          className={cn(
            'flex flex-row items-center gap-3',
            !isDisabled && 'cursor-(--cursor-interactive)',
            className
          )}
          onClick={handleClick}>
          {children}
        </div>
      </Provider>
    </Context>
  );
});

const VALID: ValidityState = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valueMissing: false,
  valid: true,
};

export type ControlFieldIndicatorRef = HTMLDivElement;
const ControlFieldIndicator = forwardRef<ControlFieldIndicatorRef, ControlFieldIndicatorProps>(
  function ControlFieldIndicator({ className, webProps, nativeProps: _nativeProps }, ref) {
    const context = useContext(Context);
    if (!context) throw new Error('ControlField.Indicator must be used within ControlField');
    const shared = {
      isSelected: context.isSelected,
      onChange: context.setSelected,
      isDisabled: context.isDisabled,
      inputRef: context.inputRef,
      'aria-labelledby': context.labelId,
      'aria-describedby': `${context.descriptionId} ${context.errorId}`,
    };
    return (
      <div {...webProps} ref={ref} className={cn('shrink-0', className)}>
        {context.control === 'checkbox' ? (
          <C.Checkbox {...shared} isInvalid={context.isInvalid} isRequired={context.isRequired}>
            <C.Checkbox.Content>
              <C.Checkbox.Control>
                <C.Checkbox.Indicator />
              </C.Checkbox.Control>
            </C.Checkbox.Content>
          </C.Checkbox>
        ) : (
          <S.Switch {...shared}>
            <S.Switch.Content>
              <S.Switch.Control>
                <S.Switch.Thumb />
              </S.Switch.Control>
            </S.Switch.Content>
          </S.Switch>
        )}
      </div>
    );
  }
);

export const ControlField = Object.assign(ControlFieldRoot, {
  Root: ControlFieldRoot,
  Indicator: ControlFieldIndicator,
});

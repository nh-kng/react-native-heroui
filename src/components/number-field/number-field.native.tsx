import { createContext, forwardRef, useContext, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

import {
  canStep,
  formatNumber,
  normalizeNumber,
  parseNumber,
  stepNumber,
  type NumberFieldOptions,
} from './number-field-state.js';
import type {
  NumberFieldDecrementButtonProps,
  NumberFieldGroupProps,
  NumberFieldIncrementButtonProps,
  NumberFieldInputProps,
  NumberFieldProps,
} from './number-field.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroTextInput } from '../../primitives/native/helpers/internal/components/hero-text-input.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type {
  TextInputRef as RNTextInputRef,
  ViewRef as RNViewRef,
} from '../../primitives/native/helpers/internal/types/index.js';
import { fieldClasses } from '../shared/field-classes.js';
import type { FieldVariant } from '../shared/field-variant.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './number-field.types.js';
export type NumberFieldRootRef = RNViewRef;
export type NumberFieldGroupRef = RNViewRef;
export type NumberFieldInputRef = RNTextInputRef;
export type NumberFieldIncrementButtonRef = RNViewRef;
export type NumberFieldDecrementButtonRef = RNViewRef;

interface FieldState {
  value: number;
  options: NumberFieldOptions;
  commit: (value: number) => void;
  draft: string | null;
  setDraft: (draft: string | null) => void;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  variant: FieldVariant;
  accessibilityLabel?: string;
}
const FieldContext = createContext<FieldState | null>(null);

function useFieldState() {
  const state = useContext(FieldContext);
  if (!state) throw new Error('NumberField parts must be used within a NumberField');
  return state;
}

/** Text being edited wins over the last committed value. */
const currentValue = ({ draft, options, value }: FieldState) =>
  draft === null ? value : parseNumber(draft, options);

const NumberFieldRoot = forwardRef<NumberFieldRootRef, NumberFieldProps>(function NumberField(
  {
    children,
    className,
    value: valueProp,
    defaultValue = NaN,
    onValueChange,
    minValue,
    maxValue,
    step,
    formatOptions,
    isDisabled = false,
    isInvalid = false,
    isRequired = false,
    isReadOnly = false,
    fullWidth = false,
    variant = 'primary',
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const [value, setValue] = useControllableValue(valueProp, defaultValue, onValueChange);
  const [draft, setDraft] = useState<string | null>(null);
  const options = { minValue, maxValue, step, formatOptions };
  const commit = (next: number) => {
    setDraft(null);
    const normalized = normalizeNumber(next, options);
    if (!Object.is(normalized, value)) setValue(normalized);
  };
  return (
    <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
      <FieldContext
        value={{
          value,
          options,
          commit,
          draft,
          setDraft,
          isDisabled,
          isInvalid,
          isReadOnly,
          variant,
          accessibilityLabel,
        }}>
        <View {...nativeProps} ref={ref} className={cn('gap-1', fullWidth && 'w-full', className)}>
          {children}
        </View>
      </FieldContext>
    </FormFieldProvider>
  );
});

const NumberFieldGroup = forwardRef<NumberFieldGroupRef, NumberFieldGroupProps>(
  function NumberFieldGroup({ children, className, nativeProps }, ref) {
    const { isDisabled, isInvalid, variant } = useFieldState();
    return (
      <View
        {...nativeProps}
        ref={ref}
        className={cn(
          fieldClasses({ variant, isInvalid, isDisabled }),
          'h-12 items-stretch',
          className
        )}>
        {children}
      </View>
    );
  }
);

const NumberFieldInput = forwardRef<NumberFieldInputRef, NumberFieldInputProps>(
  function NumberFieldInput({ className, placeholder, nativeProps }, ref) {
    const state = useFieldState();
    const { value, options, commit, draft, setDraft, isDisabled, isReadOnly } = state;
    const placeholderColor = useThemeColor('field-placeholder');
    const allowsNegative = (options.minValue ?? -Infinity) < 0;
    const step = (direction: 1 | -1) => commit(stepNumber(currentValue(state), direction, options));
    return (
      <HeroTextInput
        keyboardType={allowsNegative ? 'numbers-and-punctuation' : 'decimal-pad'}
        placeholderTextColor={placeholderColor}
        {...nativeProps}
        ref={ref}
        accessibilityRole="adjustable"
        accessibilityLabel={state.accessibilityLabel ?? nativeProps?.accessibilityLabel}
        accessibilityState={{ disabled: isDisabled }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={({ nativeEvent }) => {
          if (!isDisabled && !isReadOnly) step(nativeEvent.actionName === 'increment' ? 1 : -1);
        }}
        editable={!isDisabled && !isReadOnly}
        placeholder={placeholder}
        value={draft ?? formatNumber(value, options)}
        onChangeText={setDraft}
        onBlur={(event) => {
          nativeProps?.onBlur?.(event);
          if (draft !== null) {
            const parsed = parseNumber(draft, options);
            // Text that holds no number restores the committed value; an empty field clears it.
            commit(Number.isNaN(parsed) && draft.trim() !== '' ? value : parsed);
          }
        }}
        className={cn(
          'min-w-0 flex-1 px-3 py-0 text-base tabular-nums text-field-foreground',
          className
        )}
      />
    );
  }
);

const StepButton = forwardRef<RNViewRef, NumberFieldIncrementButtonProps & { direction: 1 | -1 }>(
  function StepButton({ children, className, direction, accessibilityLabel, nativeProps }, ref) {
    const state = useFieldState();
    const { options, commit, isDisabled: isFieldDisabled, isReadOnly } = state;
    const color = useThemeColor('field-foreground');
    const value = currentValue(state);
    const isDisabled = isFieldDisabled || isReadOnly || !canStep(value, direction, options);
    return (
      <Pressable
        {...nativeProps}
        ref={ref}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? (direction === 1 ? 'Increase' : 'Decrease')}
        accessibilityState={{ disabled: isDisabled }}
        disabled={isDisabled}
        onPress={() => commit(stepNumber(value, direction, options))}
        className={cn(
          'w-10 items-center justify-center border-field-placeholder/15 active:bg-field-foreground/10',
          direction === 1 ? 'border-s' : 'border-e',
          isDisabled && !isFieldDisabled && 'opacity-disabled',
          className
        )}>
        {children ?? (
          <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
            <Path
              d={direction === 1 ? 'M8 2.75v10.5M2.75 8h10.5' : 'M2.75 8h10.5'}
              stroke={color}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          </Svg>
        )}
      </Pressable>
    );
  }
);

const NumberFieldIncrementButton = forwardRef<
  NumberFieldIncrementButtonRef,
  NumberFieldIncrementButtonProps
>(function NumberFieldIncrementButton(props, ref) {
  return <StepButton {...props} ref={ref} direction={1} />;
});
const NumberFieldDecrementButton = forwardRef<
  NumberFieldDecrementButtonRef,
  NumberFieldDecrementButtonProps
>(function NumberFieldDecrementButton(props, ref) {
  return <StepButton {...props} ref={ref} direction={-1} />;
});

export const NumberField = Object.assign(NumberFieldRoot, {
  Root: NumberFieldRoot,
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  IncrementButton: NumberFieldIncrementButton,
  DecrementButton: NumberFieldDecrementButton,
});

import { createContext, forwardRef, useContext, useState } from 'react';
import { View } from 'react-native';

import { colorFieldText, readColorField } from './color-field-state.js';
import type {
  ColorFieldGroupProps,
  ColorFieldInputProps,
  ColorFieldPrefixProps,
  ColorFieldProps,
  ColorFieldSuffixProps,
} from './color-field.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroTextInput } from '../../primitives/native/helpers/internal/components/hero-text-input.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type {
  TextInputRef as RNTextInputRef,
  ViewRef as RNViewRef,
} from '../../primitives/native/helpers/internal/types/index.js';
import { ColorContext } from '../shared/color-context.js';
import { channelSpace, parseColor, type HsbaColor } from '../shared/color.js';
import { fieldClasses } from '../shared/field-classes.js';
import type { FieldVariant } from '../shared/field-variant.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './color-field.types.js';
export type ColorFieldRootRef = RNViewRef;
export type ColorFieldGroupRef = RNViewRef;
export type ColorFieldInputRef = RNTextInputRef;
export type ColorFieldPrefixRef = RNViewRef;
export type ColorFieldSuffixRef = RNViewRef;

interface FieldState {
  text: string;
  isChannel: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  variant: FieldVariant;
  accessibilityLabel?: string;
  edit: (text: string) => void;
  commit: () => void;
}
const FieldContext = createContext<FieldState | null>(null);

function useField() {
  const field = useContext(FieldContext);
  if (!field) throw new Error('ColorField parts must be used within a ColorField');
  return field;
}

const ColorFieldRoot = forwardRef<ColorFieldRootRef, ColorFieldProps>(function ColorField(
  {
    children,
    className,
    value,
    defaultValue,
    onValueChange,
    channel,
    colorSpace,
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
  const picker = useContext(ColorContext);
  const [color, setColor] = useControllableValue<HsbaColor | null>(
    value === undefined ? picker?.value : value ? parseColor(value) : null,
    defaultValue ? parseColor(defaultValue) : null,
    (next) => {
      onValueChange?.(next);
      if (next) picker?.onValueChange(next);
    }
  );
  const [draft, setDraft] = useState<string | null>(null);
  const space = channel && channelSpace(channel, colorSpace);
  const shown = colorFieldText(color, channel, space);
  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    const next = readColorField(draft, color, channel, space);
    if (next !== undefined && colorFieldText(next, channel, space) !== shown) setColor(next);
  };
  return (
    <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
      <FieldContext
        value={{
          text: draft ?? shown,
          isChannel: channel !== undefined,
          isDisabled,
          isInvalid,
          isReadOnly,
          variant,
          accessibilityLabel,
          edit: setDraft,
          commit,
        }}>
        <View {...nativeProps} ref={ref} className={cn('gap-1', fullWidth && 'w-full', className)}>
          {children}
        </View>
      </FieldContext>
    </FormFieldProvider>
  );
});

const ColorFieldGroup = forwardRef<ColorFieldGroupRef, ColorFieldGroupProps>(
  function ColorFieldGroup({ children, className, nativeProps }, ref) {
    const { isDisabled, isInvalid, variant } = useField();
    return (
      <View
        {...nativeProps}
        ref={ref}
        className={cn(fieldClasses({ variant, isDisabled, isInvalid }), className)}>
        {children}
      </View>
    );
  }
);

const ColorFieldInput = forwardRef<ColorFieldInputRef, ColorFieldInputProps>(
  function ColorFieldInput({ className, placeholder, nativeProps }, ref) {
    const field = useField();
    const placeholderColor = useThemeColor('field-placeholder');
    return (
      <HeroTextInput
        autoCapitalize="characters"
        autoCorrect={false}
        keyboardType={field.isChannel ? 'number-pad' : 'default'}
        placeholderTextColor={placeholderColor}
        {...nativeProps}
        ref={ref}
        accessibilityLabel={field.accessibilityLabel}
        editable={!field.isDisabled && !field.isReadOnly}
        placeholder={placeholder}
        value={field.text}
        onChangeText={field.edit}
        onBlur={(event) => {
          nativeProps?.onBlur?.(event);
          field.commit();
        }}
        className={cn(
          'min-w-0 flex-1 px-3 py-0 text-base tabular-nums text-field-foreground',
          className
        )}
      />
    );
  }
);

const ColorFieldPrefix = forwardRef<ColorFieldPrefixRef, ColorFieldPrefixProps>(
  function ColorFieldPrefix({ children, className, nativeProps }, ref) {
    return (
      <View
        {...nativeProps}
        ref={ref}
        className={cn('ms-3 shrink-0 flex-row items-center', className)}>
        {wrapNativeText(children, 'text-base text-field-placeholder')}
      </View>
    );
  }
);

const ColorFieldSuffix = forwardRef<ColorFieldSuffixRef, ColorFieldSuffixProps>(
  function ColorFieldSuffix({ children, className, nativeProps }, ref) {
    return (
      <View
        {...nativeProps}
        ref={ref}
        className={cn('me-3 shrink-0 flex-row items-center', className)}>
        {wrapNativeText(children, 'text-base text-field-placeholder')}
      </View>
    );
  }
);

export const ColorField = Object.assign(ColorFieldRoot, {
  Root: ColorFieldRoot,
  Group: ColorFieldGroup,
  Input: ColorFieldInput,
  Prefix: ColorFieldPrefix,
  Suffix: ColorFieldSuffix,
});

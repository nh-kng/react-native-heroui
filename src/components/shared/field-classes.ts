import type { FieldVariant } from './field-variant.js';

const variants: Record<FieldVariant, string> = {
  primary: 'border-field-border bg-field shadow-field',
  secondary: 'border-field-border bg-fill',
  ghost: 'border-transparent bg-transparent',
};

/** Native field box shared by authored fields, matching the 48px height of Input and Select. */
export function fieldClasses({
  variant,
  isInvalid,
  isDisabled,
  isFocused,
}: {
  variant: FieldVariant;
  isInvalid?: boolean;
  isDisabled?: boolean;
  isFocused?: boolean;
}) {
  return [
    'min-h-12 flex-row items-center overflow-hidden rounded-field border-field-width',
    variants[variant],
    isFocused && variant !== 'ghost' && 'border-field-border-focus',
    isInvalid && 'border border-danger',
    isDisabled && 'opacity-disabled',
  ];
}

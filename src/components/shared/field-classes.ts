/** Native field box shared by authored fields, matching the 48px height of Input and Select. */
export function fieldClasses({
  variant,
  isInvalid,
  isDisabled,
  isFocused,
}: {
  variant: 'primary' | 'secondary';
  isInvalid?: boolean;
  isDisabled?: boolean;
  isFocused?: boolean;
}) {
  return [
    'min-h-12 flex-row items-center overflow-hidden rounded-field border-field-width border-field-border',
    variant === 'primary' ? 'bg-field shadow-field' : 'bg-fill',
    isFocused && 'border-field-border-focus',
    isInvalid && 'border border-danger',
    isDisabled && 'opacity-disabled',
  ];
}

import { twMerge } from 'tailwind-merge';

/** `ghost` drops the fill, edge, shadow, and focus ring so a surrounding container can draw them. */
export type FieldVariant = 'primary' | 'secondary' | 'ghost';

/**
 * The React variants stay identical to upstream, which has no ghost field. Render Primary and let
 * the package's `field--ghost` class remove its box.
 */
export function resolveWebField(variant: FieldVariant | undefined, className: string | undefined) {
  return variant === 'ghost'
    ? { variant: 'primary' as const, className: twMerge('field--ghost', className) }
    : { variant, className };
}

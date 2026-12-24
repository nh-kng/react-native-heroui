import { tv } from '../../primitives/native/helpers/external/utils/cn.js';

const solid = {
  default: { root: 'bg-default', label: 'text-default-foreground' },
  accent: { root: 'bg-accent', label: 'text-accent-foreground' },
  information: { root: 'bg-information', label: 'text-information-foreground' },
  success: { root: 'bg-success', label: 'text-success-foreground' },
  warning: { root: 'bg-warning', label: 'text-warning-foreground' },
  danger: { root: 'bg-danger', label: 'text-danger-foreground' },
} as const;
const soft = {
  default: { tint: 'bg-default-soft', label: 'text-default-soft-foreground' },
  accent: { tint: 'bg-accent-soft', label: 'text-accent-soft-foreground' },
  information: { tint: 'bg-information-soft', label: 'text-information-soft-foreground' },
  success: { tint: 'bg-success-soft', label: 'text-success-soft-foreground' },
  warning: { tint: 'bg-warning-soft', label: 'text-warning-soft-foreground' },
  danger: { tint: 'bg-danger-soft', label: 'text-danger-soft-foreground' },
} as const;
/**
 * Soft colors are translucent in dark mode, so the badge fills with the page background and draws its
 * soft color in a layer above it. Otherwise the anchor shows through behind the label.
 */
const softBase = 'overflow-hidden bg-background';
const colors = ['default', 'accent', 'information', 'success', 'warning', 'danger'] as const;

export const badgeStyles = tv({
  slots: {
    root: 'absolute shrink-0 flex-row items-center justify-center gap-0.5 border border-background',
    label: 'px-0.5 font-medium',
    tint: 'absolute inset-0',
  },
  variants: {
    size: {
      sm: { root: 'min-h-4 min-w-4 rounded-xl', label: 'text-[10px] leading-[13px]' },
      md: { root: 'min-h-7 min-w-7 rounded-3xl', label: 'text-xs leading-[16px]' },
      lg: { root: 'min-h-8 min-w-8 rounded-2xl', label: 'text-sm leading-[20px]' },
    },
    variant: { primary: '', secondary: '', soft: '' },
    color: { default: '', accent: '', information: '', success: '', warning: '', danger: '' },
  },
  compoundVariants: colors.flatMap((color) => [
    { variant: 'primary' as const, color, class: solid[color] },
    {
      variant: 'soft' as const,
      color,
      class: { root: softBase, label: soft[color].label, tint: soft[color].tint },
    },
    {
      variant: 'secondary' as const,
      color,
      class: {
        root: 'bg-default',
        label: color === 'default' ? 'text-default-foreground' : soft[color].label,
      },
    },
  ]),
  defaultVariants: { size: 'md', variant: 'primary', color: 'default' },
});

/** Whether the soft fill is still in place, so a `className` background replaces it as on web. */
export function hasSoftBase(rootClassName: string): boolean {
  return rootClassName.split(' ').includes('bg-background');
}

export interface BadgeOffset {
  top?: 0;
  bottom?: 0;
  left?: 0;
  right?: 0;
  transform: [{ translateX: `${number}%` }, { translateY: `${number}%` }];
}

/** Anchors to a physical corner; React Native swaps left and right in mirrored layouts. */
export function badgeOffset(
  placement: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left',
  isMirrored: boolean
): BadgeOffset {
  const isTop = placement.startsWith('top');
  const isRight = placement.endsWith('right');
  return {
    ...(isTop ? { top: 0 } : { bottom: 0 }),
    ...(isRight !== isMirrored ? { right: 0 } : { left: 0 }),
    transform: [{ translateX: isRight ? '25%' : '-25%' }, { translateY: isTop ? '-25%' : '25%' }],
  };
}

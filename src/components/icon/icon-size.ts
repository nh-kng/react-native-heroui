import type { IconBaseProps } from './icon.types.js';

const SIZES = { xs: 12, sm: 14, md: 16, lg: 20, xl: 24 } as const;

export function resolveIconSize(size: IconBaseProps['size'] = 'md'): number {
  return typeof size === 'number' ? size : SIZES[size];
}

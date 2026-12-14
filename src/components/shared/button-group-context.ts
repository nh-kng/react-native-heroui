import { createContext } from 'react';

import type { Segment } from './segment.js';
import type { ButtonProps } from '../button/button.types.js';

export interface ButtonGroupItem extends Pick<
  ButtonProps,
  'size' | 'variant' | 'isDisabled' | 'fullWidth'
> {
  segment: Segment;
}

/** Set for each direct child of a ButtonGroup. Button clears it for its own children. */
export const ButtonGroupItemContext = createContext<ButtonGroupItem | null>(null);

export const ButtonGroupSeparatorVariantContext = createContext<ButtonProps['variant']>(undefined);

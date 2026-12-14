import { createContext } from 'react';

import type { Segment } from './segment.js';

export interface ToggleGroupItem {
  selectedKeys: ReadonlySet<string>;
  toggle: (key: string) => void;
  selectionMode: 'single' | 'multiple';
  isDisabled: boolean;
  size?: 'sm' | 'md' | 'lg';
  isStretched: boolean;
  /** Null when buttons are detached. */
  segment: Segment | null;
}

/** Native state each ToggleButton reads from its ToggleButtonGroup. */
export const ToggleGroupItemContext = createContext<ToggleGroupItem | null>(null);

export const ToggleButtonStyleContext = createContext({ labelClassName: '', isSelected: false });

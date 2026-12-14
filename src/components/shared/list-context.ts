import { createContext } from 'react';

import type { SelectionMode } from './selection-state.js';

export interface ListState {
  selectionMode: SelectionMode;
  selectedKeys: ReadonlySet<string>;
  disabledKeys?: ReadonlySet<string>;
  /** Lists inside a popover use slightly wider item padding. */
  isInPopover?: boolean;
  isVisible: (key: string) => boolean;
  onPressItem: (key: string) => void;
}

/** Set by every native component that renders ListBox items. */
export const ListContext = createContext<ListState | null>(null);

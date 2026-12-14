import { createContext } from 'react';

import type { Orientation } from './segment.js';

/** Native counterpart of the orientation React Aria's toolbar shares with groups and separators. */
export const ToolbarOrientationContext = createContext<Orientation | null>(null);

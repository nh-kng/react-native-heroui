import { createContext } from 'react';

import type { DateValue } from './calendar-state.js';

/** Date limits set on a picker and read by the calendar inside it. */
export const PickerLimitsContext = createContext<{
  minValue?: DateValue;
  maxValue?: DateValue;
} | null>(null);

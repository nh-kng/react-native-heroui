import { createContext, useContext } from 'react';

import { parseColor, type ColorInput, type HsbaColor } from './color.js';
import { useControllableValue } from './use-controllable-value.js';

/** Color shared by native controls inside a ColorPicker. */
export const ColorContext = createContext<{
  value: HsbaColor;
  onValueChange: (color: HsbaColor) => void;
} | null>(null);

/** A control's own value wins; otherwise it edits the surrounding picker's color. */
export function useColorValue(
  value: ColorInput | undefined,
  defaultValue: ColorInput | undefined,
  onValueChange: ((color: HsbaColor) => void) | undefined
) {
  const picker = useContext(ColorContext);
  return useControllableValue<HsbaColor>(
    value === undefined ? picker?.value : parseColor(value),
    parseColor(defaultValue ?? '#ffffff'),
    (color) => {
      onValueChange?.(color);
      picker?.onValueChange(color);
    }
  );
}

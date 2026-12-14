import { parseColor as parseAriaColor, type Color } from 'react-aria-components/ColorPicker';

import { formatColor, type ColorInput, type HsbaColor } from './color.js';

/** React Aria has its own color class; adapters convert at the boundary. */
export function toAriaColor(color: ColorInput): Color {
  return parseAriaColor(formatColor(color, 'hsba'));
}

export function fromAriaColor(color: Color): HsbaColor {
  const hsb = color.toFormat('hsba');
  return {
    hue: hsb.getChannelValue('hue'),
    saturation: hsb.getChannelValue('saturation'),
    brightness: hsb.getChannelValue('brightness'),
    alpha: hsb.getChannelValue('alpha'),
  };
}

/** Maps the shared value props to React Aria's, leaving absent ones out so context still applies. */
export function ariaColorProps({
  value,
  defaultValue,
  onValueChange,
  onChangeEnd,
}: {
  value?: ColorInput;
  defaultValue?: ColorInput;
  onValueChange?: (color: HsbaColor) => void;
  onChangeEnd?: (color: HsbaColor) => void;
}) {
  return {
    value: value === undefined ? undefined : toAriaColor(value),
    defaultValue: defaultValue === undefined ? undefined : toAriaColor(defaultValue),
    onChange: onValueChange && ((color: Color) => onValueChange(fromAriaColor(color))),
    onChangeEnd: onChangeEnd && ((color: Color) => onChangeEnd(fromAriaColor(color))),
  };
}

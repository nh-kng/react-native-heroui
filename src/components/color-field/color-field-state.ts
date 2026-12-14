import {
  channelRange,
  channelValue,
  formatColor,
  parseColor,
  tryParseColor,
  withChannel,
  type ColorChannel,
  type ColorSpace,
  type HsbaColor,
} from '../shared/color.js';

/** Text for the hex color, or for one channel. Alpha is shown as a percentage. */
export function colorFieldText(
  color: HsbaColor | null,
  channel?: ColorChannel,
  space?: ColorSpace
) {
  if (!color) return '';
  if (!channel) return formatColor(color, 'hex');
  const value = channelValue(color, channel, space);
  const suffix = channel === 'hue' ? '°' : channelRange(channel).max === 255 ? '' : '%';
  return `${Math.round(channel === 'alpha' ? value * 100 : value)}${suffix}`;
}

/** Reads committed text. Undefined means it holds no color and the old one should stay. */
export function readColorField(
  text: string,
  current: HsbaColor | null,
  channel?: ColorChannel,
  space?: ColorSpace
): HsbaColor | null | undefined {
  const trimmed = text.trim();
  if (trimmed === '') return null;
  if (!channel) {
    const hex = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(trimmed)?.[1];
    const color = hex && tryParseColor(`#${hex}`);
    return color ? { ...color, alpha: 1 } : undefined;
  }
  const value = parseFloat(trimmed.replace(/[^\d.-]/g, ''));
  if (Number.isNaN(value)) return undefined;
  return withChannel(
    current ?? parseColor('#000000'),
    channel,
    channel === 'alpha' ? value / 100 : value,
    space
  );
}

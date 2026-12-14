/** Color that keeps its hue and saturation when it becomes black, white, or gray. */
export interface HsbaColor {
  /** 0 to 360. */
  hue: number;
  /** 0 to 100. */
  saturation: number;
  /** 0 to 100. */
  brightness: number;
  /** 0 to 1. */
  alpha: number;
}
/** A hex, rgb(), rgba(), hsl(), hsla(), hsb(), or hsba() string, or an HsbaColor. */
export type ColorInput = string | HsbaColor;
export type ColorFormat = 'hex' | 'hexa' | 'rgb' | 'rgba' | 'hsl' | 'hsla' | 'hsb' | 'hsba';
export type ColorSpace = 'hsb' | 'hsl' | 'rgb';
export type ColorChannel =
  'hue' | 'saturation' | 'brightness' | 'lightness' | 'red' | 'green' | 'blue' | 'alpha';

type Triple = readonly [number, number, number];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const round = (value: number, digits = 0) => {
  const scale = 10 ** digits;
  return Math.round(value * scale) / scale;
};

function toRgb({ hue, saturation, brightness }: HsbaColor): Triple {
  const s = saturation / 100;
  const b = brightness / 100;
  const channel = (offset: number) => {
    const k = (offset + hue / 60) % 6;
    return (b - b * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255;
  };
  return [channel(5), channel(3), channel(1)];
}

function fromRgb([red, green, blue]: Triple, alpha: number): HsbaColor {
  const [r, g, b] = [red / 255, green / 255, blue / 255];
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  let hue = 0;
  if (delta > 0) {
    if (max === r) hue = ((g - b) / delta + 6) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
  }
  return {
    hue: hue * 60,
    saturation: max === 0 ? 0 : (delta / max) * 100,
    brightness: max * 100,
    alpha,
  };
}

/** HSL saturation and lightness; both color models share their hue. */
function toHsl({ hue, saturation, brightness }: HsbaColor): Triple {
  const b = brightness / 100;
  const lightness = b * (1 - saturation / 200);
  const limit = Math.min(lightness, 1 - lightness);
  return [hue, limit === 0 ? 0 : ((b - lightness) / limit) * 100, lightness * 100];
}

function fromHsl([hue, saturation, lightness]: Triple, alpha: number): HsbaColor {
  const l = lightness / 100;
  const brightness = l + (saturation / 100) * Math.min(l, 1 - l);
  return {
    hue,
    saturation: brightness === 0 ? 0 : 200 * (1 - l / brightness),
    brightness: brightness * 100,
    alpha,
  };
}

const HEX = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const FUNCTION = /^(rgb|hsl|hsb)a?\((.+)\)$/i;

/** Reads a color, or returns null when the text is not one. */
export function tryParseColor(input: ColorInput): HsbaColor | null {
  if (typeof input !== 'string') return input;
  const text = input.trim();
  const hex = HEX.exec(text)?.[1];
  if (hex) {
    const full = hex.length < 6 ? hex.replace(/./g, '$&$&') : hex;
    const [red = 0, green = 0, blue = 0, alpha = 255] = (full.match(/../g) ?? []).map((pair) =>
      parseInt(pair, 16)
    );
    return fromRgb([red, green, blue], alpha / 255);
  }
  const [, model, body] = FUNCTION.exec(text) ?? [];
  if (!model || !body) return null;
  const parts = body.split(/[\s,/]+/).filter(Boolean);
  const [first, second, third, opacity = '1'] = parts;
  const alpha = opacity.endsWith('%') ? parseFloat(opacity) / 100 : Number(opacity);
  const values = [first, second, third].map((part) => parseFloat(part ?? ''));
  if (parts.length > 4 || [...values, alpha].some(Number.isNaN)) return null;
  const [a = 0, b = 0, c = 0] = values;
  const safeAlpha = clamp(alpha, 0, 1);
  if (model.toLowerCase() === 'rgb') {
    return fromRgb([clamp(a, 0, 255), clamp(b, 0, 255), clamp(c, 0, 255)], safeAlpha);
  }
  const hue = a >= 0 && a <= 360 ? a : ((a % 360) + 360) % 360;
  const triple: Triple = [hue, clamp(b, 0, 100), clamp(c, 0, 100)];
  return model.toLowerCase() === 'hsl'
    ? fromHsl(triple, safeAlpha)
    : { hue, saturation: triple[1], brightness: triple[2], alpha: safeAlpha };
}

/** Reads a color and throws when the text is not one. */
export function parseColor(input: ColorInput): HsbaColor {
  const color = tryParseColor(input);
  if (!color) throw new Error(`Invalid color value: ${String(input)}`);
  return color;
}

const toHex = (value: number) => Math.round(value).toString(16).padStart(2, '0').toUpperCase();

export function formatColor(input: ColorInput, format: ColorFormat = 'hex'): string {
  const color = parseColor(input);
  const alpha = color.alpha;
  if (format === 'hex' || format === 'hexa') {
    return `#${toRgb(color).map(toHex).join('')}${format === 'hexa' ? toHex(color.alpha * 255) : ''}`;
  }
  const suffix = format.endsWith('a') ? `, ${alpha})` : ')';
  if (format === 'rgb' || format === 'rgba') {
    return `${format}(${toRgb(color)
      .map((value) => round(value))
      .join(', ')}${suffix}`;
  }
  const [hue, saturation, level] = format.startsWith('hsl')
    ? toHsl(color)
    : [color.hue, color.saturation, color.brightness];
  return `${format}(${round(hue, 2)}, ${round(saturation, 2)}%, ${round(level, 2)}%${suffix}`;
}

export function channelRange(channel: ColorChannel) {
  switch (channel) {
    case 'hue':
      return { min: 0, max: 360, step: 1 };
    case 'alpha':
      return { min: 0, max: 1, step: 0.01 };
    case 'red':
    case 'green':
    case 'blue':
      return { min: 0, max: 255, step: 1 };
    default:
      return { min: 0, max: 100, step: 1 };
  }
}

/** The color space a channel belongs to. Saturation exists in two, so it follows the request. */
export function channelSpace(channel: ColorChannel, requested: ColorSpace = 'hsb'): ColorSpace {
  if (channel === 'red' || channel === 'green' || channel === 'blue') return 'rgb';
  if (channel === 'lightness') return 'hsl';
  if (channel === 'brightness') return 'hsb';
  return requested === 'rgb' && channel !== 'alpha' ? 'hsb' : requested;
}

const RGB_INDEX = { red: 0, green: 1, blue: 2 } as const;

export function channelValue(color: HsbaColor, channel: ColorChannel, space: ColorSpace = 'hsb') {
  switch (channel) {
    case 'hue':
    case 'alpha':
    case 'brightness':
      return color[channel];
    case 'saturation':
      return space === 'hsl' ? toHsl(color)[1] : color.saturation;
    case 'lightness':
      return toHsl(color)[2];
    default:
      return toRgb(color)[RGB_INDEX[channel]];
  }
}

/** Changes one channel and keeps the hue of colors that no longer show one. */
export function withChannel(
  color: HsbaColor,
  channel: ColorChannel,
  value: number,
  space: ColorSpace = 'hsb'
): HsbaColor {
  const { min, max } = channelRange(channel);
  const next = clamp(value, min, max);
  if (channel === 'hue' || channel === 'alpha' || channel === 'brightness') {
    return { ...color, [channel]: next };
  }
  if (channel === 'red' || channel === 'green' || channel === 'blue') {
    const rgb: [number, number, number] = [...toRgb(color)];
    rgb[RGB_INDEX[channel]] = next;
    const result = fromRgb(rgb, color.alpha);
    return result.saturation === 0 ? { ...result, hue: color.hue } : result;
  }
  if (channel === 'saturation' && space !== 'hsl') return { ...color, saturation: next };
  const [hue, saturation, lightness] = toHsl(color);
  return channel === 'saturation'
    ? fromHsl([hue, next, lightness], color.alpha)
    : fromHsl([hue, saturation, next], color.alpha);
}

/** Rounds a channel to its step, as dragging and stepping do. */
export function snapChannel(channel: ColorChannel, value: number) {
  const { min, max, step } = channelRange(channel);
  return round(clamp(Math.round(value / step) * step, min, max), 2);
}

export function channelLabel(color: HsbaColor, channel: ColorChannel, space?: ColorSpace) {
  const value = channelValue(color, channel, space);
  if (channel === 'hue') return `${Math.round(value)}°`;
  if (channel === 'alpha') return `${Math.round(value * 100)}%`;
  return channelRange(channel).max === 100 ? `${Math.round(value)}%` : String(Math.round(value));
}

/** Channel positions where a straight gradient would stop matching the color model. */
export function channelStops(channel: ColorChannel): number[] {
  if (channel === 'hue') return [0, 60, 120, 180, 240, 300, 360];
  if (channel === 'lightness') return [0, 50, 100];
  const { min, max } = channelRange(channel);
  return [min, max];
}

/** The color that a slider track should show for a channel. */
export function trackColor(color: HsbaColor, channel: ColorChannel): HsbaColor {
  if (channel === 'hue') return { hue: color.hue, saturation: 100, brightness: 100, alpha: 1 };
  return { ...color, alpha: 1 };
}

/** Perceived brightness above one half, where a dark mark is easier to see. */
export function isLightColor(color: HsbaColor) {
  const [red, green, blue] = toRgb(color);
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255 > 0.5;
}

export function isSameColor(a: HsbaColor, b: HsbaColor) {
  return formatColor(a, 'hexa') === formatColor(b, 'hexa');
}

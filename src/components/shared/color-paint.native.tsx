import { useId } from 'react';
import { I18nManager, StyleSheet } from 'react-native';
import { Defs, LinearGradient, Mask, Pattern, Rect, Stop, Svg } from 'react-native-svg';

import {
  channelRange,
  channelStops,
  formatColor,
  trackColor,
  withChannel,
  type ColorChannel,
  type ColorSpace,
  type HsbaColor,
} from './color.js';

const CHECKER = 8;

/** Svg ids cannot contain the punctuation React puts in generated ones. */
const useSvgId = () => `color${useId().replace(/\W/g, '')}`;

/** Transparency pattern and a flat color, filling the parent. */
export function ColorFill({ color }: { color: HsbaColor }) {
  const id = useSvgId();
  return (
    <Svg pointerEvents="none" width="100%" height="100%" style={StyleSheet.absoluteFill}>
      {color.alpha < 1 && <CheckerDefs id={id} />}
      {color.alpha < 1 && <Rect width="100%" height="100%" fill={`url(#${id})`} />}
      <Rect width="100%" height="100%" fill={formatColor(color, 'hex')} fillOpacity={color.alpha} />
    </Svg>
  );
}

function CheckerDefs({ id }: { id: string }) {
  return (
    <Defs>
      <Pattern id={id} width={CHECKER * 2} height={CHECKER * 2} patternUnits="userSpaceOnUse">
        <Rect width={CHECKER * 2} height={CHECKER * 2} fill="#f7f7f7" />
        <Rect width={CHECKER} height={CHECKER} fill="#efefef" />
        <Rect x={CHECKER} y={CHECKER} width={CHECKER} height={CHECKER} fill="#efefef" />
      </Pattern>
    </Defs>
  );
}

/** Gradient of one channel. The first and last colors extend through the rounded ends. */
export function ChannelTrack({
  color,
  channel,
  space,
  isVertical,
  length,
  inset,
}: {
  color: HsbaColor;
  channel: ColorChannel;
  space: ColorSpace;
  isVertical: boolean;
  length: number;
  inset: number;
}) {
  const id = useSvgId();
  const { min, max } = channelRange(channel);
  const base = trackColor(color, channel);
  const isReversed = isVertical || I18nManager.isRTL;
  const from = isReversed ? length - inset : inset;
  const to = isReversed ? inset : length - inset;
  const axis = isVertical ? { x1: 0, x2: 0, y1: from, y2: to } : { x1: from, x2: to, y1: 0, y2: 0 };
  return (
    <Svg pointerEvents="none" width="100%" height="100%" style={StyleSheet.absoluteFill}>
      {channel === 'alpha' && <CheckerDefs id={`${id}checker`} />}
      <Defs>
        <LinearGradient id={id} gradientUnits="userSpaceOnUse" {...axis}>
          {channelStops(channel).map((stop) => {
            const stopColor = withChannel(base, channel, stop, space);
            return (
              <Stop
                key={stop}
                offset={(stop - min) / (max - min)}
                stopColor={formatColor(stopColor, 'hex')}
                stopOpacity={stopColor.alpha}
              />
            );
          })}
        </LinearGradient>
      </Defs>
      {channel === 'alpha' && <Rect width="100%" height="100%" fill={`url(#${id}checker)`} />}
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * Two-channel gradient. Colors change in a straight line along every channel except hue, and
 * lightness bends once in the middle, so a few rows blended with masks match the color model.
 */
export function ChannelArea({
  color,
  xChannel,
  yChannel,
  space,
}: {
  color: HsbaColor;
  xChannel: ColorChannel;
  yChannel: ColorChannel;
  space: ColorSpace;
}) {
  const id = useSvgId();
  // Hue needs several stops, so it always runs along a row.
  const isRowVertical = yChannel === 'hue';
  const rowChannel = isRowVertical ? yChannel : xChannel;
  const blendChannel = isRowVertical ? xChannel : yChannel;
  const rows = channelStops(blendChannel);
  const base = { ...color, alpha: 1 };
  const horizontal = I18nManager.isRTL ? { x1: '1', x2: '0' } : { x1: '0', x2: '1' };
  const rowAxis = isRowVertical
    ? { x1: '0', x2: '0', y1: '1', y2: '0' }
    : { ...horizontal, y1: '0', y2: '0' };
  const blendAxis = isRowVertical
    ? { ...horizontal, y1: '0', y2: '0' }
    : { x1: '0', x2: '0', y1: '1', y2: '0' };
  const rowRange = channelRange(rowChannel);
  const blendRange = channelRange(blendChannel);
  const blendOffset = (value: number) =>
    (value - blendRange.min) / (blendRange.max - blendRange.min);
  return (
    <Svg pointerEvents="none" width="100%" height="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        {rows.map((row, index) => (
          <LinearGradient key={`row${row}`} id={`${id}row${index}`} {...rowAxis}>
            {channelStops(rowChannel).map((stop) => {
              const withRow = withChannel(base, blendChannel, row, space);
              return (
                <Stop
                  key={stop}
                  offset={(stop - rowRange.min) / (rowRange.max - rowRange.min)}
                  stopColor={formatColor(withChannel(withRow, rowChannel, stop, space), 'hex')}
                />
              );
            })}
          </LinearGradient>
        ))}
        {rows.slice(1).map((row, index) => (
          <LinearGradient key={`fade${row}`} id={`${id}fade${index + 1}`} {...blendAxis}>
            <Stop offset={blendOffset(rows[index] ?? 0)} stopColor="#fff" stopOpacity={0} />
            <Stop offset={blendOffset(row)} stopColor="#fff" stopOpacity={1} />
          </LinearGradient>
        ))}
        {rows.slice(1).map((row, index) => (
          <Mask
            key={`mask${row}`}
            id={`${id}mask${index + 1}`}
            x="0"
            y="0"
            width="100%"
            height="100%">
            <Rect width="100%" height="100%" fill={`url(#${id}fade${index + 1})`} />
          </Mask>
        ))}
      </Defs>
      {rows.map((row, index) => (
        <Rect
          key={row}
          width="100%"
          height="100%"
          fill={`url(#${id}row${index})`}
          mask={index === 0 ? undefined : `url(#${id}mask${index})`}
        />
      ))}
    </Svg>
  );
}

/** Dot texture drawn over a color area. */
export function DotTexture() {
  const id = useSvgId();
  return (
    <Svg pointerEvents="none" width="100%" height="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        <Pattern id={id} width={8} height={8} patternUnits="userSpaceOnUse">
          <Rect x={3} y={3} width={2} height={2} rx={1} fill="#fff" fillOpacity={0.2} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

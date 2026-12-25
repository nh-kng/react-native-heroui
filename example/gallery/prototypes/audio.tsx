import { createIcon } from '@nh-kng/react-native-heroui';
import { useEffect, useState } from 'react';
import { View, type GestureResponderEvent } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

interface GlyphProps {
  size?: number;
  color?: string;
}

/** Voice glyph; the bundled Gravity pack has no waveform. */
export const WaveformIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M1.5 7v2M4.75 5v6M8 2v12M11.25 5v6M14.5 7v2"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
));

export const StopIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x={2.5} y={2.5} width={11} height={11} rx={2.5} fill={color} />
  </Svg>
));

export const BoltIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M9 1.75 3 9h4.25L7 14.25 13 7H8.75z"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  </Svg>
));

/** Gravity UI microphone-slash; the bundled pack only has the open microphone. */
export const MicrophoneSlashIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M8.773 9.9A3.004 3.004 0 0 1 5 7v-.94L1.97 3.03a.75.75 0 0 1 1.06-1.06l11 11a.75.75 0 1 1-1.06 1.06l-1.884-1.883a6 6 0 0 1-2.336.807v1.796a.75.75 0 0 1-1.5 0v-1.796A6 6 0 0 1 2 7v-.25a.75.75 0 0 1 1.5 0V7a4.5 4.5 0 0 0 6.481 4.042L8.825 9.885zM9.5 3.5v2.798l1.415 1.415Q11 7.369 11 7V3.5a3 3 0 0 0-5.669-1.371l1.18 1.18A1.5 1.5 0 0 1 9.5 3.5m2.587 5.385L13.2 9.997c.51-.882.8-1.905.8-2.997v-.25a.75.75 0 0 0-1.5 0V7a4.5 4.5 0 0 1-.413 1.885"
      fill={color}
      fillRule="evenodd"
    />
  </Svg>
));

/** Gravity UI chevrons-expand-up-right. */
export const ExpandIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M7.754 2.004a.75.75 0 0 0 0 1.5h4.75v4.742a.75.75 0 0 0 1.5 0V2.754a.75.75 0 0 0-.75-.75zm.492 11.992a.75.75 0 0 0 0-1.5h-4.75V7.754a.75.75 0 0 0-1.5 0v5.492a.75.75 0 0 0 .75.75z"
      fill={color}
      fillRule="evenodd"
    />
  </Svg>
));

/** Gravity UI flag. */
export const FlagIcon = createIcon(({ size, color }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M7.47 3.588a4.45 4.45 0 0 0-4.15-.224.55.55 0 0 0-.32.499v5.533a6.25 6.25 0 0 1 5.547.439l.344.207a4.02 4.02 0 0 0 3.865.148.44.44 0 0 0 .244-.395V4.182a6.26 6.26 0 0 1-5.386-.508zm5.957 7.944a5.52 5.52 0 0 1-5.307-.204l-.345-.207a4.75 4.75 0 0 0-4.314-.293L3 11.026v3.255a.75.75 0 0 1-1.5 0V3.863c0-.8.465-1.526 1.19-1.861a5.95 5.95 0 0 1 5.552.3l.144.086a4.76 4.76 0 0 0 4.447.24l.603-.278a.75.75 0 0 1 1.064.681v6.764c0 .735-.416 1.408-1.073 1.737"
      fill={color}
      fillRule="evenodd"
    />
  </Svg>
));

const barSpacing = 8;

/** Simulated microphone level that fills its width. Bars rest as dots while `isActive` is false. */
export function LevelMeter({
  isActive,
  className = 'h-6',
}: {
  isActive: boolean;
  className?: string;
}) {
  const [bars, setBars] = useState(0);
  const [levels, setLevels] = useState<readonly number[]>([]);

  useEffect(() => {
    if (!isActive || !bars) return;
    const timer = setInterval(
      () => setLevels((current) => [...current, Math.random()].slice(-bars)),
      100
    );
    return () => {
      clearInterval(timer);
      setLevels([]);
    };
  }, [isActive, bars]);

  return (
    <View
      aria-hidden
      onLayout={(event) => setBars(Math.floor(event.nativeEvent.layout.width / barSpacing))}
      className={`w-full min-w-0 flex-row items-center justify-between overflow-hidden ${className}`}>
      {Array.from({ length: bars }, (_, index) => {
        const level = levels[index - (bars - levels.length)] ?? 0;
        return (
          <View
            key={index}
            className="w-0.5 rounded-full bg-muted"
            style={{ height: level ? `${10 + level * 85}%` : 2 }}
          />
        );
      })}
    </View>
  );
}

const waveSpacing = 5;
/** Stable level for a bar of a finished recording, so the shape never changes between renders. */
function recordedLevel(index: number) {
  return Math.abs(Math.sin(index * 0.35) * 0.6 + Math.sin(index * 1.7) * 0.4);
}

/** Simulated waveform: `live` scrolls new levels in, `paused` holds them, `recorded` is stable. */
export function RecordingWave({
  mode,
  height,
  progress = 1,
  onSeek,
}: {
  mode: 'live' | 'paused' | 'recorded';
  height: number;
  /** Played share of a finished recording, from 0 to 1. */
  progress?: number;
  /** Receives the pressed or dragged-to share of the recording, from 0 to 1. */
  onSeek?: (progress: number) => void;
}) {
  const [width, setWidth] = useState(0);
  const bars = Math.floor(width / waveSpacing);
  const [levels, setLevels] = useState<readonly number[]>([]);

  useEffect(() => {
    if (mode !== 'live' || !bars) return;
    const timer = setInterval(
      () => setLevels((current) => [...current, Math.random()].slice(-bars)),
      100
    );
    return () => clearInterval(timer);
  }, [mode, bars]);

  const seek = (event: GestureResponderEvent) => {
    if (width) onSeek?.(Math.min(1, Math.max(0, event.nativeEvent.locationX / width)));
  };

  return (
    <View
      // A pointer shortcut only: the skip buttons and transcript lines also move playback.
      aria-hidden
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => onSeek !== undefined}
      onMoveShouldSetResponder={() => false}
      onResponderGrant={seek}
      onResponderMove={seek}
      className={`w-full min-w-0 overflow-hidden ${onSeek ? 'web:cursor-pointer' : ''}`}
      style={{ height }}>
      <View pointerEvents="none" className="flex-1 flex-row items-center justify-between">
        {Array.from({ length: bars }, (_, index) => {
          const position = bars > 1 ? index / (bars - 1) : 0;
          const level =
            mode === 'recorded'
              ? recordedLevel(index)
              : (levels[index - (bars - levels.length)] ?? 0);
          return (
            <View
              key={index}
              className={`w-0.5 rounded-full ${mode === 'recorded' && position <= progress ? 'bg-accent' : 'bg-muted'}`}
              style={{ height: level ? `${8 + level * 88}%` : 3 }}
            />
          );
        })}
      </View>
    </View>
  );
}

export function formatClock(totalSeconds: number) {
  return [Math.floor(totalSeconds / 3600), Math.floor(totalSeconds / 60) % 60, totalSeconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}

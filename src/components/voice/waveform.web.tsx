import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface WaveformProps {
  /** Peak amplitudes from 0 to 1. Used when no live stream is provided. */
  peaks?: readonly number[];
  stream?: MediaStream | null;
  duration?: number;
  currentTime?: number;
  onSeek?: (seconds: number) => void;
  seekLabel?: string;
  className?: string;
}

const quiet = Array.from({ length: 24 }, () => 0);

function useStreamPeaks(stream: MediaStream | null | undefined) {
  const [sample, setSample] = useState<{ stream: MediaStream; peaks: number[] }>();

  useEffect(() => {
    if (!stream || !stream.getAudioTracks().length || typeof AudioContext === 'undefined') return;
    let context: AudioContext;
    try {
      context = new AudioContext();
    } catch {
      return;
    }

    let frame = 0;
    try {
      const source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      source.connect(analyser);
      const buffer = new Float32Array(analyser.fftSize);
      let lastUpdate = 0;

      function read(time: number) {
        if (time - lastUpdate >= 50) {
          lastUpdate = time;
          analyser.getFloatTimeDomainData(buffer);
          const size = Math.floor(buffer.length / quiet.length);
          const peaks = quiet.map((_, index) => {
            let peak = 0;
            for (let offset = index * size; offset < (index + 1) * size; offset++) {
              peak = Math.max(peak, Math.abs(buffer[offset]));
            }
            return peak;
          });
          setSample({ stream: source.mediaStream, peaks });
        }
        frame = requestAnimationFrame(read);
      }

      context.resume().catch(() => undefined);
      frame = requestAnimationFrame(read);
    } catch {
      context.close().catch(() => undefined);
      return;
    }

    return () => {
      cancelAnimationFrame(frame);
      context.close().catch(() => undefined);
    };
  }, [stream]);

  return sample?.stream === stream ? sample?.peaks : undefined;
}

function normalize(value: number) {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

export function Waveform({
  peaks,
  stream,
  duration = 0,
  currentTime = 0,
  onSeek,
  seekLabel = 'Seek audio',
  className,
}: WaveformProps) {
  const livePeaks = useStreamPeaks(stream);
  const amplitudes = (stream ? livePeaks : peaks) ?? quiet;
  const bars = amplitudes.length ? amplitudes : quiet;
  const canSeek = !stream && onSeek && Number.isFinite(duration) && duration > 0;
  const progress = normalize(currentTime / duration);

  return (
    <div className={twMerge('min-w-0 text-accent', className)}>
      <svg
        aria-hidden="true"
        className="block h-7 w-full"
        viewBox={`0 0 ${bars.length * 4} 32`}
        preserveAspectRatio="none">
        {bars.map((value, index) => {
          const height = Math.max(2, normalize(value) * 30);
          return (
            <rect
              key={index}
              x={index * 4}
              y={(32 - height) / 2}
              width="2.75"
              height={height}
              rx="1"
              fill="currentColor"
              opacity={stream || (index + 1) / bars.length <= progress ? 1 : 0.42}
            />
          );
        })}
      </svg>
      {canSeek && (
        <input
          aria-label={seekLabel}
          className="w-full accent-accent"
          type="range"
          min={0}
          max={duration}
          step={Math.min(0.1, duration)}
          value={progress * duration}
          onChange={(event) => onSeek(event.currentTarget.valueAsNumber)}
        />
      )}
    </div>
  );
}

export type VoiceVisualizerState = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface VoiceVisualizerProps extends Pick<
  WaveformProps,
  'stream' | 'peaks' | 'className'
> {
  state: VoiceVisualizerState;
  label?: string;
}

const stateLabels: Record<VoiceVisualizerState, string> = {
  idle: 'Ready',
  listening: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking',
};

export function VoiceVisualizer({
  state,
  label = stateLabels[state],
  className,
  ...props
}: VoiceVisualizerProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-2 rounded-xl bg-surface-secondary px-3 py-2',
        className
      )}>
      <span role="status" className="text-sm font-medium text-foreground">
        {label}
      </span>
      <Waveform {...props} className="w-20" />
    </div>
  );
}

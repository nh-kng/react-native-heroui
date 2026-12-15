import { useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { twMerge } from 'tailwind-merge';

import { Waveform, type WaveformProps } from './waveform.web.js';

export interface AudioPlayerProps {
  src: string;
  label?: string;
  className?: string;
  peaks?: WaveformProps['peaks'];
  webProps?: Omit<
    ComponentPropsWithoutRef<'audio'>,
    | 'src'
    | 'className'
    | 'children'
    | 'controls'
    | 'aria-label'
    | 'dangerouslySetInnerHTML'
    | 'onTimeUpdate'
    | 'onDurationChange'
  >;
}

export function AudioPlayer({
  src,
  label = 'Audio player',
  className,
  peaks,
  webProps,
}: AudioPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [position, setPosition] = useState({ src, duration: 0, time: 0 });

  function update(target: HTMLAudioElement) {
    setPosition({ src, duration: target.duration, time: target.currentTime });
  }

  return (
    <div
      className={twMerge(
        'flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-surface p-3',
        className
      )}>
      <audio
        {...webProps}
        key={src}
        ref={audio}
        aria-label={label}
        className="max-w-full"
        src={src}
        controls
        onDurationChange={(event) => update(event.currentTarget)}
        onTimeUpdate={(event) => update(event.currentTarget)}
      />
      {peaks && (
        <Waveform
          peaks={peaks}
          currentTime={position.src === src ? position.time : 0}
          duration={position.src === src ? position.duration : 0}
          onSeek={(seconds) => {
            const target = audio.current;
            if (target && Number.isFinite(target.duration)) target.currentTime = seconds;
          }}
        />
      )}
    </div>
  );
}

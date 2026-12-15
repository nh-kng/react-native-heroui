import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';

import { Waveform } from './waveform.web.js';
import { Button } from '../button/index.web.js';

export interface MicSelectorProps {
  deviceId: string;
  onDeviceChange: (deviceId: string) => void;
  isMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  stream?: MediaStream | null;
  label?: string;
  defaultDeviceLabel?: string;
  muteLabel?: string;
  unmuteLabel?: string;
  className?: string;
  onError?: (error: unknown) => void;
}

export function MicSelector({
  deviceId,
  onDeviceChange,
  isMuted = false,
  onMutedChange,
  stream,
  label = 'Microphone',
  defaultDeviceLabel = 'System default',
  muteLabel = 'Mute',
  unmuteLabel = 'Unmute',
  className,
  onError,
}: MicSelectorProps) {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    const media = navigator.mediaDevices;
    if (!media?.enumerateDevices) return;
    let active = true;
    let latestRequest = 0;

    async function refresh() {
      const request = ++latestRequest;
      try {
        const available = await media.enumerateDevices();
        if (active && request === latestRequest)
          setDevices(
            available.filter(
              (device) =>
                device.kind === 'audioinput' && device.deviceId && device.deviceId !== 'default'
            )
          );
      } catch (error) {
        if (active && request === latestRequest) onError?.(error);
      }
    }

    refresh();
    media.addEventListener('devicechange', refresh);
    return () => {
      active = false;
      media.removeEventListener('devicechange', refresh);
    };
  }, [stream, onError]);

  const selectedAvailable =
    !deviceId || deviceId === 'default' || devices.some((device) => device.deviceId === deviceId);

  return (
    <div className={twMerge('flex flex-wrap items-center gap-2', className)}>
      <label className="flex items-center gap-2 text-sm text-foreground">
        {label}
        <select
          className="min-w-0 rounded-lg border border-border bg-surface px-2 py-1 text-foreground"
          value={deviceId === 'default' ? '' : deviceId}
          onChange={(event) => onDeviceChange(event.currentTarget.value)}>
          <option value="">{defaultDeviceLabel}</option>
          {!selectedAvailable && (
            <option value={deviceId} disabled>
              Microphone unavailable
            </option>
          )}
          {devices.map((device, index) => (
            <option key={device.deviceId} value={device.deviceId}>
              {device.label || `Microphone ${index + 1}`}
            </option>
          ))}
        </select>
      </label>
      {onMutedChange && (
        <Button variant="secondary" size="sm" onPress={() => onMutedChange(!isMuted)}>
          {isMuted ? unmuteLabel : muteLabel}
        </Button>
      )}
      {stream && <Waveform stream={isMuted ? null : stream} className="w-16" />}
    </div>
  );
}

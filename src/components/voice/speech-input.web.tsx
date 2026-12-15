import { useEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

import { Waveform } from './waveform.web.js';
import { Button } from '../button/index.web.js';

export interface SpeechInputProps {
  deviceId?: string;
  onTranscribe: (recording: Blob, signal: AbortSignal) => string | Promise<string>;
  onTranscript: (transcript: string) => void;
  onError?: (error: unknown) => void;
  isDisabled?: boolean;
  className?: string;
  startLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  errorLabel?: string;
}

interface RecordingSession {
  controller: AbortController;
  stream?: MediaStream;
  recorder?: MediaRecorder;
  shouldTranscribe: boolean;
}

type Stage = 'idle' | 'opening' | 'recording' | 'transcribing' | 'error';

function release(session: RecordingSession) {
  const { recorder, stream } = session;
  if (recorder) {
    recorder.ondataavailable = null;
    recorder.onerror = null;
    recorder.onstop = null;
    if (recorder.state !== 'inactive') recorder.stop();
  }
  stream?.getTracks().forEach((track) => track.stop());
}

export function SpeechInput({
  deviceId,
  onTranscribe,
  onTranscript,
  onError,
  isDisabled,
  className,
  startLabel = 'Record voice',
  confirmLabel = 'Transcribe',
  cancelLabel = 'Cancel',
  errorLabel = 'Could not record or transcribe audio.',
}: SpeechInputProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const current = useRef<RecordingSession | null>(null);

  useEffect(
    () => () => {
      const session = current.current;
      if (!session) return;
      current.current = null;
      session.controller.abort();
      release(session);
    },
    []
  );

  function finish(session: RecordingSession, nextStage: Stage) {
    if (current.current !== session) return;
    current.current = null;
    session.controller.abort();
    release(session);
    setStream(null);
    setStage(nextStage);
  }

  function reportError(session: RecordingSession, error: unknown) {
    if (current.current !== session) return;
    finish(session, 'error');
    onError?.(error);
  }

  async function start() {
    if (current.current || isDisabled) return;
    const session: RecordingSession = {
      controller: new AbortController(),
      shouldTranscribe: false,
    };
    current.current = session;
    setStage('opening');

    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        throw new Error('Audio recording is unavailable in this browser context.');
      }
      const input = await navigator.mediaDevices.getUserMedia({
        audio: deviceId ? { deviceId: { exact: deviceId } } : true,
      });
      session.stream = input;
      if (current.current !== session) {
        release(session);
        return;
      }
      const recorder = new MediaRecorder(input);
      session.recorder = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = ({ data }) => {
        if (data.size > 0) chunks.push(data);
      };
      recorder.onerror = (event) => reportError(session, event);
      recorder.onstop = async () => {
        if (current.current !== session) return;
        if (!session.shouldTranscribe || !chunks.length) {
          reportError(session, new Error('No audio was recorded.'));
          return;
        }
        release(session);
        setStream(null);

        let transcript: string;
        try {
          transcript = await onTranscribe(
            new Blob(chunks, { type: recorder.mimeType || chunks[0].type }),
            session.controller.signal
          );
        } catch (error) {
          reportError(session, error);
          return;
        }
        if (current.current !== session) return;
        current.current = null;
        setStage('idle');
        onTranscript(transcript);
      };
      recorder.start();
      setStream(input);
      setStage('recording');
    } catch (error) {
      reportError(session, error);
    }
  }

  function confirm() {
    const session = current.current;
    if (!session?.recorder || session.recorder.state !== 'recording' || isDisabled) return;
    session.shouldTranscribe = true;
    setStage('transcribing');
    session.recorder.stop();
    session.stream?.getTracks().forEach((track) => track.stop());
  }

  const status = {
    idle: '',
    opening: 'Opening microphone',
    recording: 'Recording',
    transcribing: 'Transcribing',
    error: errorLabel,
  }[stage];

  return (
    <div className={twMerge('flex flex-wrap items-center gap-2', className)}>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
      {stage === 'idle' || stage === 'error' ? (
        <Button size="sm" variant="secondary" isDisabled={isDisabled} onPress={start}>
          {startLabel}
        </Button>
      ) : (
        <>
          {stage === 'recording' && <Waveform stream={stream} className="w-20" />}
          <Button
            size="sm"
            variant="ghost"
            onPress={() => {
              if (current.current) finish(current.current, 'idle');
            }}>
            {cancelLabel}
          </Button>
          {stage === 'recording' && (
            <Button size="sm" isDisabled={isDisabled} onPress={confirm}>
              {confirmLabel}
            </Button>
          )}
        </>
      )}
    </div>
  );
}

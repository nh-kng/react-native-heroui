import { AudioPlayer } from '@nh-kng/react-native-heroui';
import {
  MicSelector,
  SpeechInput,
  VoiceVisualizer,
  Waveform,
} from '@nh-kng/react-native-heroui/voice';

export const voiceContract = (
  <>
    <AudioPlayer src="/preview.webm" peaks={[0.2, 0.7]} />
    <MicSelector deviceId="" onDeviceChange={(device) => device.toUpperCase()} />
    <SpeechInput
      onTranscribe={(recording, signal) => (signal.aborted ? '' : String(recording.size))}
      onTranscript={(transcript) => transcript.toUpperCase()}
    />
    <VoiceVisualizer state="speaking" />
    <Waveform duration={10} currentTime={3} onSeek={(time) => time.toFixed(1)} />
  </>
);

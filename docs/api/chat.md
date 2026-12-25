# AI chat and web voice

The package provides original chat components for web, iOS, and Android, and browser voice components for React. Use the existing package provider and stylesheet. Import chat from the root or `@nh-kng/react-native-heroui/chat`, and voice from the web root or `@nh-kng/react-native-heroui/voice`.

## Chat

```tsx
import {
  ChatConversation,
  ChatMessage,
  Markdown,
  PromptInput,
} from '@nh-kng/react-native-heroui/chat';
import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export function Conversation({
  messages,
  send,
}: {
  messages: readonly Message[];
  send: (prompt: string) => void;
}) {
  const [draft, setDraft] = useState('');

  return (
    <ChatConversation
      className="h-[480px]"
      composer={
        <PromptInput
          value={draft}
          onValueChange={setDraft}
          onSubmit={(prompt) => {
            send(prompt);
            setDraft('');
          }}
        />
      }>
      <ChatConversation.Messages
        items={messages}
        renderItem={(message) => (
          <ChatMessage role={message.role}>
            {message.role === 'assistant' ? <Markdown>{message.text}</Markdown> : message.text}
          </ChatMessage>
        )}
      />
    </ChatConversation>
  );
}
```

| Component | API and behavior |
| --- | --- |
| `ChatConversation` | Layout with optional `header` and `composer` slots. Give the conversation a bounded parent or explicit height. |
| `ChatListView` | A conversation picker for `threads` with stable IDs and titles. Supports a selected ID, unread and disabled rows, preview text, metadata, regular or compact density, and `onSelect`. |
| `ChatConversation.Messages` | `items` use stable string IDs and `renderItem` renders each message. Supports `header`, `footer`, and `emptyContent`. Fades content at the edges with scroll shadows. By default, follows incoming content near the end and offers a floating down-arrow button after scrolling away; `latestLabel` sets its accessible name. Set `followLatest={false}` for manual scrolling. Native uses `FlatList` and exposes `nativeListProps`. Use your screen’s keyboard-avoidance layout around the conversation if needed. Web renders each row inside a scrollable region. |
| `ChatMessage` | `role` is `user`, `assistant`, or `system`. Accepts an optional `author` and an `actions` slot. Pass plain strings for user text and compose `Markdown` for rich responses. |
| `ChatMessageActions` | Uses an array of `{ id, label, onPress, isDisabled? }` actions for app-defined operations such as retry or copy. |
| `ChatLoader` | Presents and announces a loading label. Render it conditionally while waiting for a reply. |
| `PromptInput` | Supports controlled `value` or uncontrolled `defaultValue`, `onValueChange`, and `onSubmit`. Submits trimmed text and clears an uncontrolled draft. Pass `isBusy` during a request and `onStop` to present a Stop action. Add file controls via `attachments` and `actions`, and pass `allowEmpty` to permit attachment-only sends. Web Enter submits and Shift+Enter inserts a line break. Native uses its Send button and keeps the keyboard's multiline behavior. |
| `PromptSuggestion` | Displays a `label` and passes it to `onPress` so the app can fill a draft or submit it. |
| `ChatAttachment` | Displays `name`, optional `detail`, and `status` (`ready`, `uploading`, or `failed`). Optional `onOpen` and `onRemove` add buttons. |
| `Markdown` | Reuses the package's [Markdown renderer](markdown.md), including its `isStreaming` prop. |
| `CodeBlock` | Displays literal code with optional `language`, line numbers, wrapping, and the Markdown copy hooks. Uses the existing Markdown code renderer and clipboard integration. Pass a code string directly, including any backticks or fence-like text. |
| `ChatSource` | Links approved URL schemes (`https://`, `http://`, and `mailto:`). Other values display the title as text. Supports a description and an optional navigation callback. |
| `ChatTool` | A collapsible tool display with a `name`, `status`, and details supplied as children. |
| `Reasoning` | An Accordion for app-supplied explanatory content. Supports controlled `isExpanded` and uncontrolled `defaultExpanded`. |
| `ChainOfThought` | Renders app-supplied steps with IDs, titles, optional statuses, and descriptions. Use it for visible progress or a summary. |
| `ModelSelector` | Wraps [Select](components.md) for model choices. Pass `items`, `value` or `defaultValue`, and `onValueChange`. |
| `ApprovalCard` | Displays `pending`, `approved`, or `denied` state. The app records decisions through `onApprove` and `onDeny`. Set `isBusy` while a decision is being applied. |

The app owns network requests, storage, message IDs, attachment picking and uploads, and model and approval state. The Expo gallery has a **Chats Prototype** page with a local reply simulation.

## Voice on web

| Component | API and behavior |
| --- | --- |
| `AudioPlayer` | Plays a supplied `src` with browser audio controls. Supply `peaks` for a waveform and keyboard-operable seek control. |
| `MicSelector` | Lists audio inputs exposed by the browser and calls `onDeviceChange`. An empty device ID selects the system default. Optional mute controls report changes to the app through `onMutedChange`. Pass an active `stream` to display its input level. |
| `SpeechInput` | Records with `MediaRecorder` after a user action. Confirming sends a `Blob` and an `AbortSignal` to `onTranscribe`. A successful transcript is delivered through `onTranscript`. Cancel releases the microphone and aborts pending transcription. Use `deviceId` to connect a mic selection. |
| `VoiceVisualizer` | Shows idle, listening, thinking, or speaking state with an optional stream or supplied peaks. |
| `Waveform` | Displays normalized `peaks` or samples a live `MediaStream`. Provide `duration`, `currentTime`, and `onSeek` for recorded audio seeking. |

Microphone access requires browser permission and a secure context. Available input names and recording formats depend on the browser. `MicSelector` reports selection and mute intent so the app can switch or mute its own stream. The app supplies transcription, talk state, media URLs, and prerecorded peaks. These exports are web-only.

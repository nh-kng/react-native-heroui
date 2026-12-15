import {
  ApprovalCard,
  ChainOfThought,
  ChatAttachment,
  ChatConversation,
  ChatListView,
  ChatLoader,
  ChatMessage,
  ChatMessageActions,
  ChatSource,
  ChatTool,
  CodeBlock,
  Markdown,
  ModelSelector,
  PromptInput,
  PromptSuggestion,
  Reasoning,
} from '@nh-kng/react-native-heroui/chat';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

type Message = { id: string; role: 'user' | 'assistant'; text: string; author?: string };

const models = [
  { value: 'studio', label: 'Studio' },
  { value: 'studio-light', label: 'Studio Light' },
];
const threads = [
  { id: 'planning', title: 'UI planning', preview: 'Build a chat interface' },
  { id: 'prototype', title: 'Prototype', preview: 'Explore with a clean slate' },
];
const examplePrompt = 'Help me start a chat UI';
const greeting: Message = {
  id: 'welcome',
  role: 'assistant',
  text: 'Choose a suggestion or write a message to explore this local chat demo.',
};

export function ChatDemo() {
  const [threadId, setThreadId] = useState('planning');
  const [histories, setHistories] = useState<Record<string, Message[]>>({});
  const messages = histories[threadId] ?? [greeting];
  const [draft, setDraft] = useState('');
  const [model, setModel] = useState('studio');
  const [isAttached, setIsAttached] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [decision, setDecision] = useState<'pending' | 'approved' | 'denied'>('pending');
  const reply = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextId = useRef(0);

  useEffect(
    () => () => {
      if (reply.current !== null) clearTimeout(reply.current);
    },
    []
  );

  function stop() {
    if (reply.current !== null) clearTimeout(reply.current);
    reply.current = null;
    setIsBusy(false);
  }

  function selectThread(id: string) {
    if (id === threadId) return;
    stop();
    setThreadId(id);
    setDraft('');
    setIsAttached(false);
    setDecision('pending');
  }

  function addMessage(message: Message) {
    setHistories((current) => ({
      ...current,
      [threadId]: [...(current[threadId] ?? [greeting]), message],
    }));
  }

  function send(text: string) {
    if (reply.current !== null) return;
    const turn = ++nextId.current;
    addMessage({
      id: `prompt-${turn}`,
      role: 'user',
      text: isAttached ? `${text}\nAttached: notes.txt` : text,
    });
    setDraft('');
    setIsAttached(false);
    setIsBusy(true);
    reply.current = setTimeout(() => {
      const author = models.find((item) => item.value === model)?.label;
      addMessage({
        id: `reply-${turn}`,
        role: 'assistant',
        author,
        text: 'Start with a **message history** and a composer. Add Markdown for rich assistant replies.',
      });
      reply.current = null;
      setIsBusy(false);
    }, 800);
  }

  return (
    <View className="min-h-0 flex-1 gap-2 rounded-2xl border border-border bg-surface p-3">
      <ChatListView
        threads={threads}
        selectedId={threadId}
        density="compact"
        onSelect={selectThread}
      />
      <ChatConversation
        header={
          <ModelSelector
            items={models}
            value={model}
            onValueChange={(value) => setModel(value ?? 'studio')}
          />
        }
        composer={
          <PromptInput
            placeholder="Write a message"
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            isBusy={isBusy}
            onStop={stop}
            attachments={
              isAttached ? (
                <ChatAttachment
                  name="notes.txt"
                  detail="Sample attachment"
                  onRemove={() => setIsAttached(false)}
                />
              ) : null
            }
            actions={
              !isAttached && (
                <PromptSuggestion label="Attach sample notes" onPress={() => setIsAttached(true)} />
              )
            }
          />
        }>
        <ChatConversation.Messages
          key={threadId}
          items={messages}
          renderItem={(message) => (
            <ChatMessage
              role={message.role}
              author={message.author}
              actions={
                message.role === 'user' && (
                  <ChatMessageActions
                    actions={[
                      {
                        id: 'reuse',
                        label: 'Reuse prompt',
                        onPress: () => setDraft(message.text),
                      },
                    ]}
                  />
                )
              }>
              {message.role === 'user' ? message.text : <Markdown>{message.text}</Markdown>}
              {message.id.startsWith('reply-') && (
                <>
                  <CodeBlock language="tsx">
                    {'<ChatMessage role="assistant">Hello!</ChatMessage>'}
                  </CodeBlock>
                  <ChatSource
                    title="React Native FlatList"
                    href="https://reactnative.dev/docs/flatlist"
                  />
                  <Reasoning title="Implementation steps">
                    <ChainOfThought
                      steps={[
                        { id: 'history', title: 'Render history', status: 'completed' },
                        { id: 'composer', title: 'Connect the composer', status: 'completed' },
                      ]}
                    />
                  </Reasoning>
                  <ChatTool name="Example generator" status="completed">
                    <Markdown>{'Prepared a local example.'}</Markdown>
                  </ChatTool>
                </>
              )}
            </ChatMessage>
          )}
          footer={
            <View className="gap-2 pt-2">
              {messages.length === 1 && (
                <PromptSuggestion label={examplePrompt} onPress={setDraft} />
              )}
              {isBusy && <ChatLoader />}
              {messages.length > 1 && !isBusy && (
                <ApprovalCard
                  title="Save this conversation?"
                  status={decision}
                  onApprove={() => setDecision('approved')}
                  onDeny={() => setDecision('denied')}>
                  This decision updates the local preview.
                </ApprovalCard>
              )}
            </View>
          }
        />
      </ChatConversation>
    </View>
  );
}

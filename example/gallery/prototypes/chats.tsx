import {
  AlertDialog,
  Avatar,
  Button,
  Drawer,
  Icon,
  Modal,
  PressableFeedback,
  Separator,
  Skeleton,
  Typography,
} from '@nh-kng/react-native-heroui';
import { ChatConversation, Markdown } from '@nh-kng/react-native-heroui/chat';
import { useRouter } from 'expo-router';
import { useEffect, useReducer, useState, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { copyCode } from '../copy-code';
import { LevelMeter, MicrophoneSlashIcon, StopIcon, WaveformIcon } from './audio';
import { ChatActivity } from './chat-activity';
import { ChatComposer, IconAction } from './chat-composer';
import { parseChatResponse, trimPartialTag } from './chat-response';
import { chatReducer, initialChatState, type ChatEntry, type Conversation } from './chat-state';
import { defaultModelSettings, ModelSelector } from './model-selector';
import { RenameDialog, sidebarBreakpoint, SidebarItemMenu, SidebarRow } from './prototype-sidebar';

const galleryHeaderHeight = 56;
const memories = [
  'Prefers short answers with a clear next step',
  'Launch is planned for Friday',
  'Works with a design team of four',
];

export function ChatsPrototype() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [state, dispatch] = useReducer(chatReducer, initialChatState);
  const [width, setWidth] = useState(0);
  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState<string>();
  const [composerKey, setComposerKey] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [model, setModel] = useState(defaultModelSettings);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [renaming, setRenaming] = useState<Conversation>();
  const [deleting, setDeleting] = useState<Conversation>();
  const active = state.conversations.find((item) => item.id === state.activeId);
  const isBusy = state.stream !== undefined;
  const isWide = width >= sidebarBreakpoint;

  useEffect(() => {
    if (!isBusy) return;
    const timer = setInterval(() => dispatch({ type: 'tick' }), 30);
    return () => clearInterval(timer);
  }, [isBusy]);

  const resetComposer = () => {
    setDraft('');
    setEditingId(undefined);
    setIsFullScreen(false);
    setComposerKey((key) => key + 1);
  };
  const open = (id?: string) => {
    setIsSidebarOpen(false);
    if (id === state.activeId) return;
    dispatch({ type: 'open', id });
    resetComposer();
  };
  const send = (text: string, attachments: readonly string[], now: boolean) => {
    const prompt = { text, attachments, hasReasoning: model.effort > 0 };
    if (isBusy && !now && !editingId) dispatch({ type: 'queue', prompt });
    else dispatch({ type: 'send', prompt, editingId });
    setDraft('');
    setEditingId(undefined);
  };
  const stop = () => {
    // Unsent queued prompts return to the field so stopping never loses text.
    const queued = state.queue.map((prompt) => prompt.text).filter(Boolean);
    if (queued.length) setDraft([...queued, draft].filter(Boolean).join('\n'));
    dispatch({ type: 'stop' });
  };

  const sidebar = (
    <ChatSidebar
      conversations={state.conversations}
      activeId={state.activeId}
      onOpen={open}
      onVoiceChat={() => {
        setIsSidebarOpen(false);
        setIsVoiceOpen(true);
      }}
      onVoiceNotes={() => {
        setIsSidebarOpen(false);
        router.push('/docs/guide/recording');
      }}
      onRename={setRenaming}
      onDelete={setDeleting}
    />
  );

  return (
    <View
      className="min-h-0 flex-1 flex-row"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {isWide ? (
        <View className="w-64 border-e border-border/60">{sidebar}</View>
      ) : (
        <Drawer isOpen={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <Drawer.Content placement="left" accessibilityLabel="Conversations" className="p-0">
            <View className="min-h-0 flex-1">{sidebar}</View>
          </Drawer.Content>
        </Drawer>
      )}
      <KeyboardAvoidingView
        style={{ flex: 1, minWidth: 0, minHeight: 0 }}
        enabled={Platform.OS !== 'web'}
        behavior="padding"
        keyboardVerticalOffset={insets.top + galleryHeaderHeight}>
        <View className="h-14 flex-row items-center gap-2 px-3">
          <View className="w-10">
            {!isWide && (
              <IconAction label="Open conversations" onPress={() => setIsSidebarOpen(true)}>
                <Icon name="bars" />
              </IconAction>
            )}
          </View>
          <View className="min-w-0 flex-1 items-center">
            {active ? (
              <PressableFeedback
                className="max-w-full rounded-lg px-3 py-1"
                onPress={() => setRenaming(active)}
                webProps={{ 'aria-label': `Rename ${active.title}` }}
                nativeProps={{
                  accessibilityRole: 'button',
                  accessibilityLabel: `Rename ${active.title}`,
                }}>
                <PressableFeedback.Highlight />
                <Typography.Paragraph type="body-sm" weight="semibold" truncate>
                  {active.title}
                </Typography.Paragraph>
              </PressableFeedback>
            ) : (
              <Typography.Paragraph type="body-sm" weight="semibold">
                New Chat
              </Typography.Paragraph>
            )}
          </View>
          <View className="w-10 items-end">
            <MemoriesDrawer isDisabled={!active} />
          </View>
        </View>
        <View className="min-h-0 w-full max-w-[960px] flex-1 self-center px-3 pb-3">
          <ChatConversation
            className={isFullScreen ? 'web:invisible' : undefined}
            nativeProps={{
              accessibilityElementsHidden: isFullScreen,
              importantForAccessibility: isFullScreen ? 'no-hide-descendants' : 'auto',
            }}>
            {active ? (
              <ChatConversation.Messages
                key={active.id}
                items={active.messages}
                renderItem={(message) => {
                  const isStreaming = state.stream?.messageId === message.id;
                  return (
                    <ChatRow
                      message={message}
                      shown={isStreaming ? state.stream?.shown : undefined}
                      onEdit={() => {
                        setEditingId(message.id);
                        setDraft(message.text);
                      }}
                      onBranch={() => {
                        dispatch({ type: 'branch', messageId: message.id });
                        resetComposer();
                      }}
                      isLocked={isBusy}
                    />
                  );
                }}
              />
            ) : (
              <EmptyChat modelSelector={<ModelSelector value={model} onChange={setModel} />} />
            )}
          </ChatConversation>
          {/* Beside the messages rather than in the `composer` slot, so it can cover them. */}
          <View
            className={
              isFullScreen
                ? 'absolute inset-x-0 top-0 bottom-0 z-20 gap-2 bg-background px-3 pb-3'
                : 'gap-2 pt-3'
            }>
            {state.queue.map((prompt) => (
              <View key={prompt.id} className="flex-row items-center gap-2 px-2">
                <Icon name="clock" size="sm" className="text-muted" />
                <View className="min-w-0 flex-1">
                  <Typography.Paragraph type="body-sm" color="muted" truncate>
                    {prompt.text || prompt.attachments.join(', ')}
                  </Typography.Paragraph>
                </View>
                <IconAction
                  label="Remove queued message"
                  onPress={() => dispatch({ type: 'unqueue', id: prompt.id })}>
                  <Icon name="xmark" size="sm" />
                </IconAction>
              </View>
            ))}
            <ChatComposer
              key={composerKey}
              draft={draft}
              onDraftChange={setDraft}
              onSend={send}
              onStop={stop}
              onVoiceChat={() => setIsVoiceOpen(true)}
              isBusy={isBusy}
              isEditing={editingId !== undefined}
              isNewChat={!active}
              isFullScreen={isFullScreen}
              onFullScreenChange={setIsFullScreen}
              onCancelEdit={resetComposer}
              model={model}
              onModelChange={setModel}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      {isVoiceOpen && <VoiceChat onClose={() => setIsVoiceOpen(false)} />}
      {renaming && (
        <RenameDialog
          heading="Rename conversation"
          title={renaming.title}
          onClose={() => setRenaming(undefined)}
          onRename={(title) => dispatch({ type: 'rename', id: renaming.id, title })}
        />
      )}
      <AlertDialog
        isOpen={deleting !== undefined}
        onOpenChange={(isOpen) => {
          if (!isOpen) setDeleting(undefined);
        }}>
        <AlertDialog.Content className="sm:max-w-[400px]">
          <AlertDialog.Header>
            <AlertDialog.Icon status="danger" />
            <AlertDialog.Title>Delete conversation?</AlertDialog.Title>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <Typography.Paragraph color="muted">
              {`“${deleting?.title ?? ''}” will be removed from this preview.`}
            </Typography.Paragraph>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <AlertDialog.Close>
              <Button variant="tertiary">Cancel</Button>
            </AlertDialog.Close>
            <AlertDialog.Close>
              <Button
                variant="danger"
                onPress={() => {
                  if (!deleting) return;
                  dispatch({ type: 'delete', id: deleting.id });
                  if (deleting.id === state.activeId) resetComposer();
                }}>
                Delete
              </Button>
            </AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    </View>
  );
}

function EmptyChat({ modelSelector }: { modelSelector: ReactNode }) {
  return (
    <View className="flex-1 items-center justify-center gap-2 px-6">
      <Avatar size="lg" color="accent">
        <Avatar.Fallback>AI</Avatar.Fallback>
      </Avatar>
      <Typography.Heading type="h4" align="center">
        What’s on your mind?
      </Typography.Heading>
      <Typography.Paragraph type="body-sm" color="muted" align="center">
        Ask anything, or switch to voice and talk it through.
      </Typography.Paragraph>
      <View className="mt-1 sm:hidden">{modelSelector}</View>
    </View>
  );
}

/** Holds the reply's place until its first text arrives. */
function ReplySkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Thinking"
      accessibilityLiveRegion="polite"
      className="w-full gap-3 py-3">
      <Skeleton className="h-4 w-28 rounded-lg" />
      <Skeleton className="h-4 w-11/12 rounded-lg" />
      <Skeleton className="h-4 w-3/5 rounded-lg" />
    </View>
  );
}

function ChatRow({
  message,
  shown,
  onEdit,
  onBranch,
  isLocked,
}: {
  message: ChatEntry;
  /** Characters revealed so far, or undefined once the reply is complete. */
  shown?: number;
  onEdit: () => void;
  onBranch: () => void;
  isLocked: boolean;
}) {
  const [isCopied, setIsCopied] = useState(false);
  const isUser = message.role === 'user';
  const isStreaming = shown !== undefined;
  const source = isStreaming
    ? trimPartialTag(message.text.slice(0, Math.max(0, shown)))
    : message.text;
  const { thinking, text } = isUser
    ? { thinking: undefined, text: source }
    : parseChatResponse(source);
  const hasThinking = thinking !== undefined && thinking.parts.length > 0;

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  if (isStreaming && !text && !hasThinking) return <ReplySkeleton />;

  return (
    <View className={isUser ? 'max-w-[85%] gap-2 self-end' : 'w-full'}>
      <View
        role="group"
        accessibilityLabel={isUser ? 'You' : 'Assistant'}
        className={isUser ? 'max-w-full items-end gap-2 self-end' : 'w-full gap-2'}>
        {hasThinking && <ChatActivity thinking={thinking} isStreaming={isStreaming} />}
        {message.attachments?.map((name) => (
          <View key={name} className="flex-row items-center gap-2">
            <Icon name="paperclip" size="sm" className="text-muted" />
            <Typography.Paragraph type="body-sm">{name}</Typography.Paragraph>
          </View>
        ))}
        {isUser
          ? text !== '' && (
              <View className="max-w-full rounded-2xl bg-accent-soft px-3 py-2">
                <Typography.Paragraph>{text}</Typography.Paragraph>
              </View>
            )
          : text !== '' && <Markdown isStreaming={isStreaming}>{text}</Markdown>}
      </View>
      {!isStreaming && (
        <View className={`flex-row ${isUser ? 'justify-end' : '-ms-2'}`}>
          {text !== '' && (
            <IconAction
              label={isCopied ? 'Copied' : 'Copy message'}
              onPress={() =>
                void copyCode(text).then(
                  () => setIsCopied(true),
                  () => undefined
                )
              }>
              <Icon name={isCopied ? 'check' : 'copy'} size="sm" className="text-muted" />
            </IconAction>
          )}
          {isUser ? (
            <IconAction label="Edit message" isDisabled={isLocked} onPress={onEdit}>
              <Icon name="pencil" size="sm" className="text-muted" />
            </IconAction>
          ) : (
            <IconAction label="Branch from here" isDisabled={isLocked} onPress={onBranch}>
              <Icon name="code-fork" size="sm" className="text-muted" />
            </IconAction>
          )}
        </View>
      )}
    </View>
  );
}

function ChatSidebar({
  conversations,
  activeId,
  onOpen,
  onVoiceChat,
  onVoiceNotes,
  onRename,
  onDelete,
}: {
  conversations: readonly Conversation[];
  activeId?: string;
  onOpen: (id?: string) => void;
  onVoiceChat: () => void;
  onVoiceNotes: () => void;
  onRename: (conversation: Conversation) => void;
  onDelete: (conversation: Conversation) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <View className="min-h-0 flex-1 py-3">
      <View className="px-3">
        <SidebarRow icon={WaveformIcon} label="Voice Chat" onPress={onVoiceChat} />
        <SidebarRow
          icon="pencil"
          label="New Chat"
          isActive={activeId === undefined}
          onPress={() => onOpen()}
        />
        <Separator className="my-2" />
        <SidebarRow
          icon="microphone"
          label="Voice Notes"
          trailing="chevron-right"
          onPress={onVoiceNotes}
        />
        <Separator className="my-2" />
        <SidebarRow
          icon="clock"
          label="Recents"
          trailing={isExpanded ? 'chevron-up' : 'chevron-down'}
          expanded={isExpanded}
          onPress={() => setIsExpanded(!isExpanded)}
        />
      </View>
      <ScrollView className="min-h-0 flex-1" contentContainerClassName="px-3">
        {isExpanded &&
          conversations.map((conversation) => (
            <View key={conversation.id}>
              <SidebarRow
                label={conversation.title}
                isActive={conversation.id === activeId}
                hasMenu
                onPress={() => onOpen(conversation.id)}
              />
              <View className="absolute inset-y-0 end-0 justify-center">
                <SidebarItemMenu
                  title={conversation.title}
                  onRename={() => onRename(conversation)}
                  onDelete={() => onDelete(conversation)}
                />
              </View>
            </View>
          ))}
        {isExpanded && conversations.length === 0 && (
          <Typography.Paragraph type="body-sm" color="muted" className="px-2">
            No recent conversations
          </Typography.Paragraph>
        )}
      </ScrollView>
      <View className="flex-row items-center gap-3 border-t border-border/60 px-4 pt-3">
        <Avatar size="sm">
          <Avatar.Fallback>AL</Avatar.Fallback>
        </Avatar>
        <Typography.Paragraph type="body-sm" weight="medium">
          Alex Lee
        </Typography.Paragraph>
      </View>
    </View>
  );
}

function MemoriesDrawer({ isDisabled }: { isDisabled: boolean }) {
  return (
    <Drawer>
      <Drawer.Trigger>
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          isDisabled={isDisabled}
          webProps={{ 'aria-label': 'Conversation memories' }}
          nativeProps={{ accessibilityLabel: 'Conversation memories' }}>
          <Icon name="bookmark" />
        </Button>
      </Drawer.Trigger>
      <Drawer.Content placement="right">
        <Drawer.CloseTrigger />
        <Drawer.Header>
          <Drawer.Title>Conversation memories</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <View className="gap-3">
            {memories.map((memory) => (
              <Typography.Paragraph key={memory} type="body-sm">
                {memory}
              </Typography.Paragraph>
            ))}
          </View>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  );
}

function VoiceChat({ onClose }: { onClose: () => void }) {
  const [isMuted, setIsMuted] = useState(false);
  return (
    <Modal
      isOpen
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}>
      <Modal.Content size="sm" placement="center" accessibilityLabel="Voice chat">
        <View className="items-center gap-6 py-6">
          <Avatar size="lg" color="accent">
            <Avatar.Fallback>AI</Avatar.Fallback>
          </Avatar>
          <Typography.Heading type="h4">{isMuted ? 'Muted' : 'Listening…'}</Typography.Heading>
          <LevelMeter isActive={!isMuted} className="h-12" />
          <View className="flex-row gap-4">
            <IconAction
              label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
              size="lg"
              variant={isMuted ? 'danger-soft' : 'secondary'}
              className="rounded-full"
              onPress={() => setIsMuted(!isMuted)}>
              {isMuted ? <MicrophoneSlashIcon /> : <Icon name="microphone" />}
            </IconAction>
            <IconAction
              label="End voice chat"
              size="lg"
              variant="danger"
              className="rounded-full"
              onPress={onClose}>
              <StopIcon />
            </IconAction>
          </View>
        </View>
      </Modal.Content>
    </Modal>
  );
}

import {
  Button,
  Dropdown,
  Icon,
  Kbd,
  ScrollShadow,
  Surface,
  TextArea,
  Typography,
  type ButtonProps,
} from '@nh-kng/react-native-heroui';
import { useEffect, useRef, useState, type ComponentRef, type ReactElement } from 'react';
import { Platform, View } from 'react-native';

import { ExpandIcon, LevelMeter, StopIcon, WaveformIcon } from './audio';
import { ModelSelector, type ModelSettings } from './model-selector';

interface ChatComposerProps {
  draft: string;
  onDraftChange: (draft: string) => void;
  onSend: (text: string, attachments: readonly string[], now: boolean) => void;
  onStop: () => void;
  onVoiceChat: () => void;
  isBusy: boolean;
  isEditing: boolean;
  /** The empty chat already shows the model pill on phones. */
  isNewChat: boolean;
  /** Fills the parent, which must give the composer a bounded height. */
  isFullScreen: boolean;
  onFullScreenChange: (isFullScreen: boolean) => void;
  onCancelEdit: () => void;
  model: ModelSettings;
  onModelChange: (model: ModelSettings) => void;
}

const dictation = 'Remind me to review the pricing page before the launch on Friday'.split(' ');
const silentTicks = 4;
/** Menu button, row gaps, and field padding around a single line of text. */
const singleLineInset = 68;
const measuredCharacters = 300;
/** Half the single-row height, so one line is a pill and taller layouts keep the same corners. */
const radiusClass = 'rounded-[28px] web:rounded-[26px] web:md:rounded-[24px]';
const fieldClass = 'h-auto w-full resize-none web:block web:field-sizing-content';
const skills = ['Meeting recap', 'Email drafts', 'Translation'];

export function IconAction({
  label,
  children,
  ...props
}: Omit<ButtonProps, 'webProps' | 'nativeProps' | 'isIconOnly'> & { label: string }) {
  return (
    <Button
      size="sm"
      variant="ghost"
      {...props}
      isIconOnly
      webProps={{ 'aria-label': label }}
      nativeProps={{ accessibilityLabel: label }}>
      {children}
    </Button>
  );
}

/** On web the shadow is the scroller; a native text input scrolls itself. */
function FieldScroll({ className, children }: { className: string; children: ReactElement }) {
  if (Platform.OS !== 'web') return children;
  return (
    <ScrollShadow size={24} className={className}>
      {children}
    </ScrollShadow>
  );
}

/**
 * One row while the text fits on a line; longer text, attachments, and dictation stack above the
 * controls, and full screen fills the chat area. The field keeps its position in the tree so
 * switching layouts never drops focus or the caret.
 */
export function ChatComposer({
  draft,
  onDraftChange,
  onSend,
  onStop,
  onVoiceChat,
  isBusy,
  isEditing,
  isNewChat,
  isFullScreen,
  onFullScreenChange,
  onCancelEdit,
  model,
  onModelChange,
}: ChatComposerProps) {
  const [attachments, setAttachments] = useState<readonly string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const field = useRef<ComponentRef<typeof TextArea>>(null);
  const [heard, setHeard] = useState(0);
  const [activeSkills, setActiveSkills] = useState<ReadonlySet<string>>(new Set());
  const [rowWidth, setRowWidth] = useState(0);
  const [controlsWidth, setControlsWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);
  const canSend = draft.trim().length > 0 || attachments.length > 0;
  // Compared with the single-row width in both layouts, so the wider field never flips it back.
  const isWrapped =
    draft.includes('\n') ||
    (draft !== '' && rowWidth > 0 && textWidth > rowWidth - controlsWidth - singleLineInset);
  const isMultiline = isWrapped || attachments.length > 0 || isListening || isFullScreen;

  useEffect(() => {
    if (!isListening) return;
    const timer = setInterval(() => setHeard((count) => count + 1), 350);
    return () => clearInterval(timer);
  }, [isListening]);

  const word = isListening ? dictation[heard - silentTicks] : undefined;
  useEffect(() => {
    if (word) onDraftChange(draft ? `${draft.trimEnd()} ${word}` : word);
    // Each tick adds one word to whatever the draft holds at that moment.
  }, [heard]);

  const startListening = () => {
    setHeard(0);
    setIsListening(true);
  };
  const attach = () => setAttachments((current) => [...current, `photo-${current.length + 1}.png`]);
  const submit = (now = false) => {
    if (!canSend) return;
    onSend(draft.trim(), attachments, now);
    setAttachments([]);
    setIsListening(false);
    onFullScreenChange(false);
  };
  const changeFullScreen = (next: boolean) => {
    onFullScreenChange(next);
    field.current?.focus();
  };

  const placeholder = isListening
    ? 'Listening…'
    : isBusy
      ? Platform.OS === 'web'
        ? '⌘⏎ to send now'
        : 'Queue a message'
      : 'Ask anything…';

  const menu = (
    <ComposerMenu skills={activeSkills} onSkillsChange={setActiveSkills} onAttach={attach} />
  );
  const modelSelector = <ModelSelector value={model} onChange={onModelChange} />;
  const micButton = (
    <IconAction label="Dictate" onPress={startListening}>
      <Icon name="microphone" />
    </IconAction>
  );
  const stopButton = isBusy && (
    <IconAction label="Stop reply" onPress={onStop}>
      <StopIcon />
    </IconAction>
  );
  const sendButton = (
    <IconAction
      label={isBusy ? 'Queue message' : 'Send message'}
      variant={canSend ? 'primary' : 'ghost'}
      isDisabled={!canSend}
      onPress={() => submit()}>
      <Icon name="arrow-up" />
    </IconAction>
  );
  const attachmentTiles = attachments.length > 0 && (
    <View className="min-w-0 flex-1 flex-row flex-wrap gap-2 p-1">
      {attachments.map((name) => (
        <View key={name} className="h-16 w-28 justify-between rounded-xl bg-surface-secondary p-2">
          <View className="flex-row items-start justify-between">
            <Icon name="picture" className="text-muted" />
            <IconAction
              label={`Remove ${name}`}
              className="-me-1 -mt-1 size-6 min-w-0"
              onPress={() => setAttachments((current) => current.filter((item) => item !== name))}>
              <Icon name="xmark" size="xs" />
            </IconAction>
          </View>
          <Typography.Paragraph type="body-xs" truncate>
            {name}
          </Typography.Paragraph>
        </View>
      ))}
    </View>
  );
  const stackedControls = (modelClassName: string) => (
    <View className="flex-row items-center gap-1">
      {menu}
      <View className="min-w-0 flex-1 px-2">
        {isListening && <LevelMeter isActive={heard >= silentTicks} />}
      </View>
      {isListening ? (
        <IconAction
          label="Stop dictation"
          variant="secondary"
          onPress={() => setIsListening(false)}>
          <StopIcon />
        </IconAction>
      ) : (
        <>
          <View className={`me-1 ${modelClassName}`}>{modelSelector}</View>
          {stopButton}
          {micButton}
        </>
      )}
      {sendButton}
    </View>
  );
  // The button sits on the first row, whichever that is.
  const expandButton = isMultiline && !isListening && !isFullScreen && (
    <IconAction
      label="Expand to full screen"
      className="self-start"
      onPress={() => changeFullScreen(true)}>
      <ExpandIcon className="text-muted" />
    </IconAction>
  );
  const expandRow = isEditing ? 'editing' : attachments.length > 0 ? 'attachments' : 'field';

  return (
    <Surface
      className={`relative flex w-full flex-col gap-1 p-2 ${radiusClass} ${isFullScreen ? 'min-h-0 flex-1' : ''}`}>
      <View aria-hidden pointerEvents="none" className="absolute inset-0 overflow-hidden opacity-0">
        <View className="w-[4000px] flex-row">
          <View onLayout={(event) => setTextWidth(event.nativeEvent.layout.width)}>
            <Typography.Paragraph className="text-sm web:whitespace-pre web:text-base web:sm:text-sm">
              {draft.slice(0, measuredCharacters)}
            </Typography.Paragraph>
          </View>
        </View>
      </View>
      {isEditing && (
        <View className={`flex-row items-center gap-1 ps-2 ${isFullScreen ? 'pe-10' : ''}`}>
          <View className="min-w-0 flex-1">
            <Typography.Paragraph type="body-sm" color="muted" weight="medium">
              Editing message
            </Typography.Paragraph>
          </View>
          {expandRow === 'editing' && expandButton}
          <IconAction label="Cancel editing" onPress={onCancelEdit}>
            <Icon name="xmark" />
          </IconAction>
        </View>
      )}
      {attachmentTiles && (
        <View className={`flex-row gap-1 ${isFullScreen ? 'pe-10' : ''}`}>
          {attachmentTiles}
          {expandRow === 'attachments' && expandButton}
        </View>
      )}
      <View
        className={`flex-row gap-1 ${isFullScreen ? 'min-h-0 flex-1' : 'items-center'}`}
        onLayout={(event) => setRowWidth(event.nativeEvent.layout.width)}>
        {!isMultiline && menu}
        <View key="field" className="min-w-0 flex-1">
          <FieldScroll className={isFullScreen ? 'h-full' : 'max-h-40'}>
            <TextArea
              ref={field}
              variant="ghost"
              value={draft}
              onChangeText={onDraftChange}
              placeholder={placeholder}
              className={`${fieldClass} px-2 py-2.5 web:py-1.5 ${
                isFullScreen
                  ? 'flex-1 pe-12 web:min-h-full'
                  : 'max-h-40 min-h-10 web:max-h-none web:min-h-0'
              }`}
              webProps={{
                rows: 1,
                'aria-label': 'Message',
                onKeyDown(event) {
                  const hasCommand = event.metaKey || event.ctrlKey;
                  if (hasCommand && event.key.toLowerCase() === 'u') {
                    event.preventDefault();
                    attach();
                    return;
                  }
                  if (isFullScreen) {
                    // Enter adds a line here; only the send button sends.
                    if (event.key === 'Escape' && !event.nativeEvent.isComposing)
                      changeFullScreen(false);
                    return;
                  }
                  if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing)
                    return;
                  event.preventDefault();
                  submit(hasCommand);
                },
              }}
              nativeProps={{ accessibilityLabel: 'Message' }}
            />
          </FieldScroll>
        </View>
        {isMultiline ? (
          expandRow === 'field' && expandButton
        ) : (
          <View
            className="flex-row items-center gap-1"
            onLayout={(event) => setControlsWidth(event.nativeEvent.layout.width)}>
            {/* The single row is too narrow for the pill on phones; it appears once stacked. */}
            <View className="me-1 hidden sm:flex">{modelSelector}</View>
            {!canSend && (
              <IconAction label="Start voice chat" onPress={onVoiceChat}>
                <WaveformIcon />
              </IconAction>
            )}
            {micButton}
            {stopButton}
            {canSend && sendButton}
          </View>
        )}
      </View>
      {isMultiline && stackedControls(isNewChat && !isFullScreen ? 'hidden sm:flex' : 'flex')}
      {isFullScreen && (
        <View className="absolute end-2 top-2 z-10">
          <IconAction
            label="Exit full screen"
            variant="secondary"
            className="shadow-sm"
            onPress={() => changeFullScreen(false)}>
            <Icon name="xmark" />
          </IconAction>
        </View>
      )}
    </Surface>
  );
}

function ComposerMenu({
  skills: selected,
  onSkillsChange,
  onAttach,
}: {
  skills: ReadonlySet<string>;
  onSkillsChange: (skills: ReadonlySet<string>) => void;
  onAttach: () => void;
}) {
  const count = selected.size ? String(selected.size) : undefined;
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          webProps={{ 'aria-label': 'Add to message' }}
          nativeProps={{ accessibilityLabel: 'Add to message' }}>
          <Icon name="plus" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content
        accessibilityLabel="Add to message"
        placement="top"
        align="start"
        className="min-w-60">
        <Dropdown.Item id="files" textValue="Add files or photos" onAction={onAttach}>
          <Icon name="paperclip" className="text-muted" />
          <Dropdown.ItemTitle>Add files or photos</Dropdown.ItemTitle>
          {Platform.OS === 'web' && (
            <Kbd className="ms-auto" variant="light">
              <Kbd.Abbr keyValue="command" />
              <Kbd.Content>U</Kbd.Content>
            </Kbd>
          )}
        </Dropdown.Item>
        <Dropdown.Submenu>
          <Dropdown.SubmenuTrigger id="skills" textValue={count ? `Skills, ${count} on` : 'Skills'}>
            <Icon name="puzzle" className="text-muted" />
            <Dropdown.ItemTitle>Skills</Dropdown.ItemTitle>
            {count && (
              <Typography.Paragraph type="body-sm" color="muted" className="ms-auto">
                {count}
              </Typography.Paragraph>
            )}
          </Dropdown.SubmenuTrigger>
          <Dropdown.SubmenuContent accessibilityLabel="Skills">
            <Dropdown.Group
              selectionMode="multiple"
              selectedKeys={selected}
              onSelectionChange={onSkillsChange}>
              {skills.map((skill) => (
                <Dropdown.Item key={skill} id={skill} textValue={skill}>
                  <Dropdown.ItemIndicator />
                  <Dropdown.ItemTitle>{skill}</Dropdown.ItemTitle>
                </Dropdown.Item>
              ))}
            </Dropdown.Group>
          </Dropdown.SubmenuContent>
        </Dropdown.Submenu>
      </Dropdown.Content>
    </Dropdown>
  );
}

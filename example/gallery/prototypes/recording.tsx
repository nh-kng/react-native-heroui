import {
  AlertDialog,
  Avatar,
  Button,
  Card,
  Drawer,
  Dropdown,
  Icon,
  ListBox,
  Modal,
  PressableFeedback,
  RadioGroup,
  Separator,
  Skeleton,
  Spinner,
  Surface,
  Switch,
  Tabs,
  Typography,
} from '@nh-kng/react-native-heroui';
import { Markdown } from '@nh-kng/react-native-heroui/chat';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ScrollView, Share, View } from 'react-native';
import Animated, {
  Extrapolation,
  FadeIn,
  interpolate,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { copyCode } from '../copy-code';
import { FlagIcon, formatClock, RecordingWave, StopIcon } from './audio';
import { IconAction } from './chat-composer';
import { RenameDialog, sidebarBreakpoint, SidebarItemMenu, SidebarRow } from './prototype-sidebar';
import {
  sampleRecordings,
  speakerNames,
  summaryTemplates,
  templateNames,
  transcript,
  type SavedRecording,
  type SummaryTemplate,
} from './recording-data';

type Phase =
  | 'ready'
  | 'requesting'
  | 'denied'
  | 'recording'
  | 'paused'
  | 'stopping'
  | 'processing'
  | 'uploading'
  | 'failed';

type PanelView = 'transcript' | 'summary';

const messages: Record<Phase, { title: string; description: string }> = {
  ready: {
    title: 'Summary template',
    description: 'Choose how your recording is summarized.',
  },
  requesting: {
    title: 'Checking microphone access',
    description: 'Allow microphone access so your note can be recorded.',
  },
  denied: {
    title: 'Microphone Access Required',
    description: 'Enable microphone access in settings, then try again.',
  },
  recording: { title: 'Recording', description: '' },
  paused: { title: 'Recording paused', description: '' },
  stopping: { title: 'Saving recording', description: '' },
  processing: { title: 'Preparing the transcript', description: '' },
  uploading: { title: 'Uploading recording', description: '' },
  failed: { title: 'Upload failed. Retry or delete this recording.', description: '' },
};

const microphones = ['Built-in Microphone', 'Wireless Earbuds', 'USB Microphone'];
const stepMs = 900;
const seekMs = 10_000;
const column = 'w-full max-w-[960px] self-center px-3';
/** A primary button with its label: 64 + 6 + 16, with a little room. */
const controlsHeight = 88;
const minStageHeight = 220;
/** Space kept above and below the clock and waveform before scrolling starts to squeeze them. */
const stagePadding = 12;
/** Space above and below them when the finished player opens. */
const playerPadding = 32;
/** Transcript shown below the full-height player, which hints that the page scrolls. */
const peekHeight = 120;

function isSetup(phase: Phase) {
  return phase === 'ready' || phase === 'requesting' || phase === 'denied';
}

function isSaving(phase: Phase) {
  return phase === 'stopping' || phase === 'processing' || phase === 'uploading';
}

/** Adds real elapsed time while `isRunning`, so a throttled timer never falls behind. */
function useTicker(isRunning: boolean, onTick: (delta: number) => void) {
  const callback = useRef(onTick);
  useEffect(() => {
    callback.current = onTick;
  });
  useEffect(() => {
    if (!isRunning) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      callback.current(now - last);
      last = now;
    }, 200);
    return () => clearInterval(timer);
  }, [isRunning]);
}

export function RecordingPrototype() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('ready');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [marks, setMarks] = useState<readonly number[]>([]);
  const [bodyHeight, setBodyHeight] = useState(0);
  const [template, setTemplate] = useState<SummaryTemplate>('General');
  const [microphone, setMicrophone] = useState(microphones[0]);
  const [isAccessDenied, setIsAccessDenied] = useState(false);
  const [isUploadFailing, setIsUploadFailing] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [recordings, setRecordings] = useState<readonly SavedRecording[]>(sampleRecordings);
  const [nextNumber, setNextNumber] = useState(1);
  /** The saved recording on screen; undefined shows the recorder, which keeps running either way. */
  const [activeId, setActiveId] = useState<string>();
  const [width, setWidth] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [renaming, setRenaming] = useState<SavedRecording>();
  const [deleting, setDeleting] = useState<SavedRecording | 'session'>();
  const active = recordings.find(({ id }) => id === activeId);
  const isWide = width >= sidebarBreakpoint;
  const sessionTitle = `Recording ${nextNumber}`;
  const elapsed = Math.floor(elapsedMs / 1000);
  const status =
    marks.length > 0 && (phase === 'recording' || phase === 'paused')
      ? `${messages[phase].title} · ${marks.length} ${marks.length === 1 ? 'mark' : 'marks'}`
      : messages[phase].title;

  useTicker(phase === 'recording', (delta) => setElapsedMs((value) => value + delta));

  useEffect(() => {
    const next: Partial<Record<Phase, Phase>> = {
      requesting: isAccessDenied ? 'denied' : 'recording',
      stopping: 'processing',
      processing: 'uploading',
      uploading: isUploadFailing ? 'failed' : 'ready',
    };
    const following = next[phase];
    if (!following) return;
    const timer = setTimeout(() => {
      setPhase(following);
      if (following !== 'ready') return;
      const id = `recording-${nextNumber}`;
      setRecordings((current) => [
        { id, title: `Recording ${nextNumber}`, elapsedMs, marks, template },
        ...current,
      ]);
      setNextNumber(nextNumber + 1);
      setElapsedMs(0);
      setMarks([]);
      // Opens the result, unless another recording is being read.
      setActiveId((current) => current ?? id);
    }, stepMs);
    return () => clearTimeout(timer);
  }, [phase, isAccessDenied, isUploadFailing, nextNumber, elapsedMs, marks, template]);

  const open = (id?: string) => {
    setIsSidebarOpen(false);
    setActiveId(id);
    if (phase === 'denied') setPhase('ready');
  };
  const discardSession = () => {
    if (phase === 'recording') setPhase('paused');
    setDeleting('session');
  };
  const confirmDelete = () => {
    if (deleting === 'session') {
      setElapsedMs(0);
      setMarks([]);
      setPhase('ready');
    } else if (deleting) {
      setRecordings((current) => current.filter(({ id }) => id !== deleting.id));
      if (deleting.id === activeId) setActiveId(undefined);
    }
  };
  const sidebar = (
    <RecordingSidebar
      recordings={recordings}
      activeId={activeId}
      sessionLabel={
        isSetup(phase) ? 'New Recording' : `${sessionTitle} · ${formatClock(elapsed).slice(3)}`
      }
      onOpen={open}
      onChats={() => {
        setIsSidebarOpen(false);
        router.push('/docs/guide/chats');
      }}
      onRename={setRenaming}
      onDelete={setDeleting}
    />
  );
  const controls = (
    <Controls
      phase={phase}
      onStart={() => setPhase('requesting')}
      onPause={() => setPhase('paused')}
      onResume={() => setPhase('recording')}
      onFinish={() => setPhase('stopping')}
      onRetry={() => setPhase('uploading')}
      onMark={() =>
        setMarks((current) => (current.includes(elapsed) ? current : [...current, elapsed]))
      }
      onDelete={discardSession}
      onSettings={() => setIsSettingsOpen(true)}
    />
  );

  return (
    <View
      className="min-h-0 flex-1 flex-row overflow-hidden bg-background"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {isWide ? (
        <View className="w-64 border-e border-border/60">{sidebar}</View>
      ) : (
        <Drawer isOpen={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <Drawer.Content placement="left" accessibilityLabel="Recordings" className="p-0">
            <View className="min-h-0 flex-1">{sidebar}</View>
          </Drawer.Content>
        </Drawer>
      )}
      <View className="min-h-0 min-w-0 flex-1">
        <View className="h-14 flex-row items-center gap-2 px-3">
          <View className="w-10">
            {!isWide && (
              <IconAction label="Open recordings" onPress={() => setIsSidebarOpen(true)}>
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
              <Typography.Paragraph type="body-sm" weight="semibold" truncate>
                {isSetup(phase) ? 'New Recording' : sessionTitle}
              </Typography.Paragraph>
            )}
          </View>
          <View className="w-10 items-end">
            <RecordingMenu
              canDelete={
                active !== undefined ||
                phase === 'recording' ||
                phase === 'paused' ||
                phase === 'failed'
              }
              canConfigure={!active && (phase === 'ready' || phase === 'denied')}
              onDelete={() => (active ? setDeleting(active) : discardSession())}
              onSettings={() => setIsSettingsOpen(true)}
            />
          </View>
        </View>

        <View
          className="min-h-0 flex-1"
          onLayout={(event) => setBodyHeight(event.nativeEvent.layout.height)}>
          {active ? (
            <FinishedRecording key={active.id} bodyHeight={bodyHeight} recording={active} />
          ) : (
            <>
              <ScrollView
                key={isSetup(phase) ? 'setup' : 'session'}
                className="heroui-scrollbar min-h-0 flex-1"
                contentContainerClassName={`${column} grow ${isSetup(phase) ? 'py-2' : ''}`}>
                {isSetup(phase) ? (
                  <SetupCard phase={phase} template={template} onTemplateChange={setTemplate} />
                ) : (
                  <Stage
                    height={Math.max(minStageHeight, bodyHeight - controlsHeight - 24)}
                    clockMs={elapsedMs}
                    status={status}
                    isFailed={phase === 'failed'}
                    wave={{ mode: phase === 'recording' ? 'live' : 'paused' }}
                  />
                )}
              </ScrollView>
              <View className="py-3">{controls}</View>
            </>
          )}
        </View>
      </View>

      <MicrophoneSettings
        isOpen={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        microphone={microphone}
        onMicrophoneChange={setMicrophone}>
        <SimulationSwitch
          label="Deny microphone access"
          value={isAccessDenied}
          onChange={setIsAccessDenied}
        />
        <SimulationSwitch
          label="Fail the upload"
          value={isUploadFailing}
          onChange={setIsUploadFailing}
        />
      </MicrophoneSettings>

      {renaming && (
        <RenameDialog
          heading="Rename recording"
          title={renaming.title}
          onClose={() => setRenaming(undefined)}
          onRename={(title) =>
            setRecordings((current) =>
              current.map((item) => (item.id === renaming.id ? { ...item, title } : item))
            )
          }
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
            <AlertDialog.Title>Delete recording?</AlertDialog.Title>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <Typography.Paragraph color="muted">
              {`“${deleting === 'session' ? sessionTitle : (deleting?.title ?? '')}” will be removed from this preview.`}
            </Typography.Paragraph>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <AlertDialog.Close>
              <Button variant="tertiary">Cancel</Button>
            </AlertDialog.Close>
            <AlertDialog.Close>
              <Button variant="danger" onPress={confirmDelete}>
                Delete
              </Button>
            </AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    </View>
  );
}

function RecordingSidebar({
  recordings,
  activeId,
  sessionLabel,
  onOpen,
  onChats,
  onRename,
  onDelete,
}: {
  recordings: readonly SavedRecording[];
  activeId?: string;
  /** Names the recorder row, which leads back to a recording in progress. */
  sessionLabel: string;
  onOpen: (id?: string) => void;
  onChats: () => void;
  onRename: (recording: SavedRecording) => void;
  onDelete: (recording: SavedRecording) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <View className="min-h-0 flex-1 py-3">
      <View className="px-3">
        <SidebarRow
          icon="microphone"
          label={sessionLabel}
          isActive={activeId === undefined}
          onPress={() => onOpen()}
        />
        <Separator className="my-2" />
        <SidebarRow icon="comment" label="Chats" trailing="chevron-right" onPress={onChats} />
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
          recordings.map((recording) => (
            <View key={recording.id}>
              <SidebarRow
                label={recording.title}
                isActive={recording.id === activeId}
                hasMenu
                onPress={() => onOpen(recording.id)}
              />
              <View className="absolute inset-y-0 end-0 justify-center">
                <SidebarItemMenu
                  title={recording.title}
                  onRename={() => onRename(recording)}
                  onDelete={() => onDelete(recording)}
                />
              </View>
            </View>
          ))}
        {isExpanded && recordings.length === 0 && (
          <Typography.Paragraph type="body-sm" color="muted" className="px-2">
            No recent recordings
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

/** Clock, status, and waveform, sized to the height they are given. */
function Stage({
  height,
  availableHeight = height,
  clockMs,
  status,
  isFailed = false,
  wave,
  clockStyle,
  onContentHeight,
}: {
  height: number;
  /** Space the clock and waveform are sized for, when the stage itself is shorter. */
  availableHeight?: number;
  clockMs: number;
  status: string;
  isFailed?: boolean;
  wave: Omit<ComponentProps<typeof RecordingWave>, 'height'>;
  clockStyle?: ComponentProps<typeof Animated.View>['style'];
  /** Reports the height of the clock and waveform without the empty space around them. */
  onContentHeight?: (height: number) => void;
}) {
  const clockSize = availableHeight < 440 ? 'text-4xl' : 'text-5xl';
  return (
    <View className="justify-center" style={{ height }}>
      <View
        className="items-center gap-6"
        onLayout={(event) => onContentHeight?.(event.nativeEvent.layout.height)}>
        <Animated.View style={[{ alignItems: 'center', gap: 4 }, clockStyle]}>
          <Typography.Heading
            type="h1"
            align="center"
            className={`font-bold tabular-nums ${clockSize}`}>
            {formatClock(Math.floor(clockMs / 1000))}
          </Typography.Heading>
          <View accessibilityLiveRegion="polite">
            <Typography.Paragraph
              type="body-sm"
              align="center"
              color={isFailed ? undefined : 'muted'}
              className={isFailed ? 'text-danger' : undefined}>
              {status}
            </Typography.Paragraph>
          </View>
        </Animated.View>
        <RecordingWave {...wave} height={Math.max(40, Math.min(availableHeight * 0.25, 128))} />
      </View>
    </View>
  );
}

/**
 * The player opens at full size with the transcript below. Scrolling shrinks the
 * stage away; the controls and tabs stick, and the controls become a one-row player. The controls
 * keep one height in both forms, so nothing below them jumps.
 */
function FinishedRecording({
  bodyHeight,
  recording: { title, elapsedMs, marks, template },
}: {
  bodyHeight: number;
  recording: SavedRecording;
}) {
  /** Playback position, or null before playback starts and after it ends. */
  const [positionMs, setPositionMs] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [view, setView] = useState<PanelView>('transcript');
  const [isCompact, setIsCompact] = useState(false);
  const [stickyHeight, setStickyHeight] = useState(controlsHeight + 60);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useSharedValue(0);
  const [contentHeight, setContentHeight] = useState(minStageHeight);
  const availableHeight = Math.max(minStageHeight, bodyHeight - stickyHeight - peekHeight);
  const stageHeight = Math.min(availableHeight, contentHeight + playerPadding * 2);
  // Scrolling first uses up the empty space around the content, and only then squeezes it.
  const fittedHeight = Math.min(stageHeight, contentHeight + stagePadding * 2);
  const compactAt = stageHeight - fittedHeight * 0.3;
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.set(event.contentOffset.y);
  });
  useAnimatedReaction(
    () => scrollY.get() >= compactAt,
    (next, previous) => {
      if (next !== previous) scheduleOnRN(setIsCompact, next);
    }
  );
  const squeeze = useDerivedValue(() =>
    Math.min(1, Math.max(0, stageHeight - scrollY.get()) / fittedHeight)
  );
  // Squeezes height only, so the waveform keeps its width; the clock narrows itself to match.
  const stageStyle = useAnimatedStyle(() => ({
    opacity: interpolate(squeeze.get(), [0.3, 0.7], [0, 1], Extrapolation.CLAMP),
    transform: [
      // Stays centered in the space that is left.
      { translateY: -Math.min(Math.max(scrollY.get(), 0), stageHeight) / 2 },
      { scaleY: squeeze.get() },
    ],
  }));
  const clockStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: squeeze.get() }] }));
  const total = formatClock(Math.floor(elapsedMs / 1000));
  const status = isPlaying ? 'Playing' : positionMs === null ? 'Recording saved' : 'Paused';

  useTicker(isPlaying, (delta) => {
    const next = (positionMs ?? 0) + delta;
    if (next >= elapsedMs) setIsPlaying(false);
    setPositionMs(next >= elapsedMs ? null : next);
  });

  const seekTo = (target: number) =>
    // Stops short of the end, which would otherwise count as finished playing.
    setPositionMs(Math.max(0, Math.min(elapsedMs - 1, target)));
  const wave = {
    mode: 'recorded',
    progress: positionMs === null ? 1 : positionMs / Math.max(1, elapsedMs),
    onSeek: (progress: number) => seekTo(progress * elapsedMs),
  } as const;
  const playback = {
    isPlaying,
    onPlay: () => setIsPlaying(!isPlaying),
    onSkip: (offset: number) => seekTo((positionMs ?? 0) + offset),
  };

  return (
    <Tabs
      value={view}
      onValueChange={(next) => {
        setView(next === 'summary' ? 'summary' : 'transcript');
        // Starts the other tab at its top without bringing the full player back.
        if (isCompact) scrollRef.current?.scrollTo({ y: stageHeight, animated: false });
      }}
      className="min-h-0 flex-1 gap-0">
      <Animated.ScrollView
        ref={scrollRef}
        className="heroui-scrollbar"
        style={{ flex: 1, minHeight: 0 }}
        stickyHeaderIndices={[0, 2]}
        scrollEventThrottle={1}
        onScroll={onScroll}>
        {/* Zero height: it stays pinned while the player below scrolls up over it, and once it has
          shrunk away it covers nothing. */}
        <View pointerEvents={isCompact ? 'none' : 'box-none'} style={{ height: 0 }}>
          <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0 }, stageStyle]}>
            <View className={column}>
              <Stage
                height={stageHeight}
                availableHeight={availableHeight}
                clockMs={positionMs ?? elapsedMs}
                status={positionMs === null ? status : `${status} · ${total}`}
                wave={wave}
                clockStyle={clockStyle}
                onContentHeight={setContentHeight}
              />
            </View>
          </Animated.View>
        </View>
        <View style={{ height: stageHeight }} />
        <View
          className="bg-background"
          onLayout={(event) => setStickyHeight(event.nativeEvent.layout.height)}>
          <View className={`${column} gap-3 pb-3`}>
            <View className="justify-center" style={{ height: controlsHeight }}>
              {isCompact ? (
                <Animated.View
                  key="compact"
                  entering={FadeIn.duration(180)}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <PlaybackActions {...playback} isCompact />
                  <View className="min-w-0 flex-1 gap-1">
                    <RecordingWave {...wave} height={36} />
                    <View className="flex-row items-center justify-between gap-2">
                      <View className="min-w-0 flex-1">
                        <Typography.Paragraph type="body-xs" color="muted" truncate>
                          {status}
                        </Typography.Paragraph>
                      </View>
                      <Typography.Paragraph type="body-xs" color="muted" className="tabular-nums">
                        {positionMs === null
                          ? total
                          : `${formatClock(Math.floor(positionMs / 1000))} / ${total}`}
                      </Typography.Paragraph>
                    </View>
                  </View>
                </Animated.View>
              ) : (
                <Animated.View key="full" entering={FadeIn.duration(180)}>
                  <PlaybackActions {...playback} />
                </Animated.View>
              )}
            </View>
            <Tabs.List
              className="self-stretch"
              webProps={{ 'aria-label': 'Recording content' }}
              nativeProps={{ accessibilityLabel: 'Recording content' }}>
              <Tabs.Indicator />
              <Tabs.Tab value="transcript" className="flex-1">
                Transcript
              </Tabs.Tab>
              <Tabs.Tab value="summary" className="flex-1">
                AI Summary
              </Tabs.Tab>
            </Tabs.List>
          </View>
        </View>
        {/* Fills the space under the sticky player, so even short content can scroll to compact. */}
        <View className={`${column} pb-3`} style={{ minHeight: bodyHeight - stickyHeight }}>
          <Tabs.Panel value="transcript" className="mt-0 flex grow flex-col p-0">
            <Surface className="grow gap-4 rounded-2xl p-5">
              <Transcript
                elapsed={Math.floor(elapsedMs / 1000)}
                position={positionMs === null ? undefined : positionMs / 1000}
                marks={marks}
                onSeek={(second) => seekTo(second * 1000)}
              />
            </Surface>
          </Tabs.Panel>
          <Tabs.Panel value="summary" className="mt-0 flex grow flex-col p-0">
            <Surface className="grow gap-4 rounded-2xl p-5">
              <Summary title={title} template={template} />
            </Surface>
          </Tabs.Panel>
        </View>
      </Animated.ScrollView>
    </Tabs>
  );
}

function PlaybackActions({
  isPlaying,
  isCompact = false,
  onPlay,
  onSkip,
}: {
  isPlaying: boolean;
  isCompact?: boolean;
  onPlay: () => void;
  onSkip: (offset: number) => void;
}) {
  const playLabel = isPlaying ? 'Pause' : 'Play';
  if (isCompact) {
    return (
      <View className="flex-row items-center gap-1">
        <IconAction label="Back 10s" onPress={() => onSkip(-seekMs)}>
          <Icon name="arrow-rotate-left" />
        </IconAction>
        <IconAction size="md" variant="primary" label={playLabel} onPress={onPlay}>
          <Icon name={isPlaying ? 'pause' : 'play-fill'} />
        </IconAction>
        <IconAction label="Forward 10s" onPress={() => onSkip(seekMs)}>
          <Icon name="arrow-rotate-right" />
        </IconAction>
      </View>
    );
  }
  return (
    <ActionRow>
      <RoundAction label="Back 10s" onPress={() => onSkip(-seekMs)}>
        <Icon name="arrow-rotate-left" size="lg" />
      </RoundAction>
      <RoundAction isPrimary label={playLabel} onPress={onPlay}>
        <Icon name={isPlaying ? 'pause' : 'play-fill'} size="xl" />
      </RoundAction>
      <RoundAction label="Forward 10s" onPress={() => onSkip(seekMs)}>
        <Icon name="arrow-rotate-right" size="lg" />
      </RoundAction>
    </ActionRow>
  );
}

function ActionRow({ children }: { children: ReactNode }) {
  return <View className="flex-row items-start justify-center gap-2">{children}</View>;
}

function RecordingMenu({
  canDelete,
  canConfigure,
  onDelete,
  onSettings,
}: {
  canDelete: boolean;
  canConfigure: boolean;
  onDelete: () => void;
  onSettings: () => void;
}) {
  const label = 'Recording options';
  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          isDisabled={!canDelete && !canConfigure}
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Icon name="ellipsis-vertical" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content accessibilityLabel={label} align="end">
        <Dropdown.Item
          id="settings"
          textValue="Microphone settings"
          isDisabled={!canConfigure}
          onAction={onSettings}>
          <Icon name="gear" className="text-muted" />
          <Dropdown.ItemTitle>Microphone settings</Dropdown.ItemTitle>
        </Dropdown.Item>
        <Dropdown.Item
          id="delete"
          textValue="Delete recording"
          variant="danger"
          isDisabled={!canDelete}
          onAction={onDelete}>
          <Icon name="trash-bin" className="text-danger" />
          <Dropdown.ItemTitle>Delete recording</Dropdown.ItemTitle>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}

function Controls({
  phase,
  onStart,
  onPause,
  onResume,
  onFinish,
  onRetry,
  onMark,
  onDelete,
  onSettings,
}: {
  phase: Phase;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onFinish: () => void;
  onRetry: () => void;
  onMark: () => void;
  onDelete: () => void;
  onSettings: () => void;
}) {
  if (phase === 'recording' || phase === 'paused') {
    const isPaused = phase === 'paused';
    return (
      <ActionRow>
        <RoundAction label={isPaused ? 'Resume' : 'Pause'} onPress={isPaused ? onResume : onPause}>
          <Icon name={isPaused ? 'play' : 'pause'} size="lg" />
        </RoundAction>
        <RoundAction isPrimary variant="danger" label="Finish" onPress={onFinish}>
          <StopIcon size="xl" />
        </RoundAction>
        <RoundAction label="Mark" isDisabled={isPaused} onPress={onMark}>
          <FlagIcon size="lg" />
        </RoundAction>
      </ActionRow>
    );
  }
  if (phase === 'failed') {
    return (
      <ActionRow>
        <RoundAction label="Delete" onPress={onDelete}>
          <Icon name="trash-bin" size="lg" />
        </RoundAction>
        <RoundAction isPrimary label="Retry" onPress={onRetry}>
          <Icon name="arrows-rotate-right" size="xl" />
        </RoundAction>
        <View className="w-20" />
      </ActionRow>
    );
  }
  if (phase === 'ready' || phase === 'denied') {
    return (
      <ActionRow>
        <RoundAction label="Settings" onPress={onSettings}>
          <Icon name="gear" size="lg" />
        </RoundAction>
        <RoundAction
          isPrimary
          variant="danger"
          label={phase === 'denied' ? 'Try again' : 'Record'}
          onPress={onStart}>
          <Icon name="microphone" size="xl" />
        </RoundAction>
        <View className="w-20" />
      </ActionRow>
    );
  }
  return (
    <ActionRow>
      <RoundAction
        isPrimary
        isLoading
        label={phase === 'requesting' ? 'Requesting' : 'Saving'}
        onPress={() => undefined}>
        <Spinner size="lg" className="text-accent-foreground" />
      </RoundAction>
    </ActionRow>
  );
}

function RoundAction({
  label,
  children,
  onPress,
  isPrimary = false,
  isLoading = false,
  isDisabled = false,
  variant = 'primary',
}: {
  label: string;
  children: ReactNode;
  onPress: () => void;
  isPrimary?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  variant?: 'primary' | 'danger';
}) {
  return (
    <View className="w-20 items-center gap-1.5">
      <View className="h-16 justify-center">
        <Button
          isIconOnly
          variant={isPrimary ? variant : 'secondary'}
          isLoading={isLoading}
          isDisabled={isLoading || isDisabled}
          className={isPrimary ? 'size-16 rounded-full' : 'size-12 rounded-full'}
          onPress={onPress}
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          {children}
        </Button>
      </View>
      <Typography.Paragraph type="body-xs" color="muted" align="center" className="leading-4">
        {label}
      </Typography.Paragraph>
    </View>
  );
}

function SetupCard({
  phase,
  template,
  onTemplateChange,
}: {
  phase: Phase;
  template: SummaryTemplate;
  onTemplateChange: (template: SummaryTemplate) => void;
}) {
  const { title, description } = messages[phase];
  return (
    <Card>
      <Card.Header>
        <Card.Title>{messages.ready.title}</Card.Title>
        <Card.Description>{messages.ready.description}</Card.Description>
      </Card.Header>
      <Card.Body className="gap-0">
        <View accessibilityLiveRegion="polite">
          {phase !== 'ready' && (
            <Typography.Paragraph type="body-sm" className="pb-3">
              {`${title}. ${description}`}
            </Typography.Paragraph>
          )}
        </View>
        {/* The negative margin lines the row icons up with the card's title. */}
        <ListBox
          accessibilityLabel="Summary template"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={new Set([template])}
          disabledKeys={phase === 'requesting' ? new Set(templateNames) : undefined}
          onSelectionChange={(keys) => {
            const next = templateNames.find((name) => keys.has(name));
            if (next) onTemplateChange(next);
          }}
          className="-mx-3 w-auto">
          {templateNames.map((name) => (
            <ListBox.Item key={name} id={name} textValue={name}>
              <Icon name={summaryTemplates[name].icon} className="text-muted" />
              <View className="min-w-0 flex-1">
                <ListBox.ItemTitle>{name}</ListBox.ItemTitle>
                <ListBox.ItemDescription>
                  {summaryTemplates[name].description}
                </ListBox.ItemDescription>
              </View>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Card.Body>
    </Card>
  );
}

/** Pressing a line moves playback to it; the line being played is highlighted. */
function Transcript({
  elapsed,
  position,
  marks,
  onSeek,
}: {
  elapsed: number;
  /** Playback position in seconds, once playback has started. */
  position?: number;
  marks: readonly number[];
  onSeek: (second: number) => void;
}) {
  const lines = transcript.filter(({ at }) => at <= elapsed);
  const rows = lines.map((line, index) => {
    const end = lines[index + 1]?.at ?? Infinity;
    const isMarked = marks.some((mark) => mark >= line.at && mark < end);
    const isPlayed = position !== undefined && position >= line.at && position < end;
    return (
      <PressableFeedback
        key={line.at}
        onPress={() => onSeek(line.at)}
        webProps={{ 'aria-pressed': isPlayed }}
        nativeProps={{ accessibilityRole: 'button', 'aria-selected': isPlayed }}
        className={`-mx-2 flex-row items-start gap-4 rounded-lg px-2 py-1.5 ${isPlayed ? 'bg-surface-secondary' : ''}`}>
        <PressableFeedback.Highlight />
        <View className="w-11 gap-1">
          <Typography.Paragraph type="body-xs" color="muted" className="leading-5 tabular-nums">
            {formatClock(line.at).slice(3)}
          </Typography.Paragraph>
          {isMarked && (
            <FlagIcon size="sm" className="self-start text-danger" accessibilityLabel="Marked" />
          )}
        </View>
        <View className="min-w-0 flex-1">
          <Typography.Paragraph
            type="body-xs"
            weight="semibold"
            className="leading-5 text-accent-soft-foreground">
            {speakerNames[line.speaker]}
          </Typography.Paragraph>
          <Typography.Paragraph type="body-sm">{line.text}</Typography.Paragraph>
        </View>
      </PressableFeedback>
    );
  });
  return <View className="gap-1">{rows}</View>;
}

function Summary({ title, template }: { title: string; template: SummaryTemplate }) {
  const [isCopied, setIsCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const { summary } = summaryTemplates[template];

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  useEffect(() => {
    if (!isRegenerating) return;
    const timer = setTimeout(() => setIsRegenerating(false), stepMs);
    return () => clearTimeout(timer);
  }, [isRegenerating]);

  const copy = () =>
    copyCode(summary).then(
      () => setIsCopied(true),
      () => undefined
    );

  return (
    <>
      <View className="flex-row items-center gap-1">
        <View className="min-w-0 flex-1">
          <Typography.Heading type="h5" truncate>
            Summary
          </Typography.Heading>
          <Typography.Paragraph type="body-xs" color="muted">
            {`${template} template`}
          </Typography.Paragraph>
        </View>
        <IconAction
          label={isCopied ? 'Copied' : 'Copy summary'}
          isDisabled={isRegenerating}
          onPress={() => void copy()}>
          <Icon name={isCopied ? 'check' : 'copy'} className="text-muted" />
        </IconAction>
        <IconAction
          label="Regenerate summary"
          isDisabled={isRegenerating}
          onPress={() => setIsRegenerating(true)}>
          <Icon name="arrows-rotate-right" className="text-muted" />
        </IconAction>
        <IconAction
          label="Share summary"
          isDisabled={isRegenerating}
          onPress={() => {
            // Browsers without a share sheet reject, so the text is copied instead.
            Share.share({ title, message: summary }).catch((error: unknown) => {
              if (!(error instanceof Error && error.name === 'AbortError')) void copy();
            });
          }}>
          <Icon name="arrow-up-from-line" className="text-muted" />
        </IconAction>
      </View>
      {isRegenerating ? (
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Preparing summary"
          className="gap-3">
          <Skeleton className="h-4 w-40 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-11/12 rounded-lg" />
          <Skeleton className="h-4 w-3/5 rounded-lg" />
        </View>
      ) : (
        <Markdown>{summary}</Markdown>
      )}
    </>
  );
}

function MicrophoneSettings({
  isOpen,
  onOpenChange,
  microphone,
  onMicrophoneChange,
  children,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  microphone: string;
  onMicrophoneChange: (microphone: string) => void;
  children: ReactNode;
}) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Content size="sm" placement="center">
        <Modal.CloseTrigger />
        <Modal.Header>
          <Modal.Title>Microphone Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <View className="gap-6">
            <RadioGroup
              value={microphone}
              onValueChange={onMicrophoneChange}
              webProps={{ 'aria-label': 'Microphone' }}
              nativeProps={{ accessibilityLabel: 'Microphone' }}>
              {microphones.map((name) => (
                <RadioGroup.Item key={name} value={name}>
                  {name}
                </RadioGroup.Item>
              ))}
            </RadioGroup>
            <View className="gap-3">
              <Typography.Paragraph type="body-sm" color="muted">
                Preview error states
              </Typography.Paragraph>
              {children}
            </View>
          </View>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>
            <Button>Done</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}

function SimulationSwitch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <Typography.Paragraph type="body-sm">{label}</Typography.Paragraph>
      <Switch
        isSelected={value}
        onSelectedChange={onChange}
        webProps={{ 'aria-label': label }}
        nativeProps={{ accessibilityLabel: label }}>
        <Switch.Thumb />
      </Switch>
    </View>
  );
}

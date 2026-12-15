import type { HTMLAttributes, ReactNode } from 'react';
import type { FlatListProps } from 'react-native';

import type { MarkdownProps } from '../markdown/markdown.types.js';
import type { SelectProps, SelectTriggerProps } from '../select/select.types.js';
import type { PlatformOptions, ViewOptions } from '../shared/platform-options.js';
import type { TextAreaProps } from '../text-area/text-area.types.js';

export interface ChatSurfaceProps {
  className?: string;
  webProps?: PlatformOptions<HTMLAttributes<HTMLDivElement>>;
  nativeProps?: ViewOptions;
}

export interface ChatContentProps extends ChatSurfaceProps {
  children?: ReactNode;
}

export interface ChatConversationProps extends ChatContentProps {
  header?: ReactNode;
  composer?: ReactNode;
}

export interface ChatMessageListItem {
  id: string;
}

export interface ChatMessageListProps<T extends ChatMessageListItem> extends ChatSurfaceProps {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  emptyContent?: ReactNode;
  /** Start at the latest message and follow incoming content while near the end. */
  followLatest?: boolean;
  latestLabel?: string;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<HTMLAttributes<HTMLDivElement>, 'role' | 'aria-label' | 'onScroll'>;
  nativeListProps?: PlatformOptions<
    FlatListProps<T>,
    | 'data'
    | 'renderItem'
    | 'keyExtractor'
    | 'horizontal'
    | 'numColumns'
    | 'inverted'
    | 'ListHeaderComponent'
    | 'ListFooterComponent'
    | 'ListEmptyComponent'
    | 'onLayout'
    | 'onScroll'
    | 'onContentSizeChange'
    | 'maintainVisibleContentPosition'
    | 'accessibilityLabel'
  >;
}

export interface ChatThread {
  id: string;
  title: string;
  preview?: string;
  metadata?: string;
  isUnread?: boolean;
  isDisabled?: boolean;
}

export interface ChatListViewProps extends ChatSurfaceProps {
  threads: readonly ChatThread[];
  selectedId?: string;
  onSelect: (id: string) => void;
  density?: 'regular' | 'compact';
  accessibilityLabel?: string;
  unreadLabel?: string;
  emptyContent?: ReactNode;
}

export interface ChatMessageProps extends ChatContentProps {
  role: 'user' | 'assistant' | 'system';
  author?: string;
  actions?: ReactNode;
}

export interface ChatMessageAction {
  id: string;
  label: string;
  onPress: () => void;
  isDisabled?: boolean;
}

export interface ChatMessageActionsProps extends ChatSurfaceProps {
  actions: readonly ChatMessageAction[];
}

export interface ChatLoaderProps extends ChatSurfaceProps {
  label?: string;
}

export interface PromptInputProps extends ChatSurfaceProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSubmit: (prompt: string) => void;
  onStop?: () => void;
  isBusy?: boolean;
  isDisabled?: boolean;
  /** Allow submitting an empty prompt, for example when there are attachments. */
  allowEmpty?: boolean;
  placeholder?: string;
  accessibilityLabel?: string;
  submitLabel?: string;
  stopLabel?: string;
  attachments?: ReactNode;
  actions?: ReactNode;
  inputWebProps?: Omit<NonNullable<TextAreaProps['webProps']>, 'aria-label'>;
  inputNativeProps?: Omit<NonNullable<TextAreaProps['nativeProps']>, 'accessibilityLabel'>;
}

export interface PromptSuggestionProps {
  label: string;
  onPress: (label: string) => void;
  className?: string;
  isDisabled?: boolean;
}

export interface ChatAttachmentProps extends ChatSurfaceProps {
  name: string;
  detail?: string;
  status?: 'ready' | 'uploading' | 'failed';
  statusText?: string;
  onOpen?: () => void;
  onRemove?: () => void;
  removeLabel?: string;
}

export interface CodeBlockProps extends Pick<
  MarkdownProps,
  | 'className'
  | 'classNames'
  | 'showLineNumbers'
  | 'wrapCodeLines'
  | 'showCopyButton'
  | 'onCopyCode'
  | 'onCopySuccess'
  | 'onCopyError'
> {
  children: string;
  language?: string;
}

export interface ChatSourceProps extends ChatSurfaceProps {
  title: string;
  href: string;
  description?: string;
  onNavigate?: (href: string) => void;
}

export type ChatTaskStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface ReasoningProps extends ChatContentProps {
  title?: string;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

export interface ChatToolProps extends ReasoningProps {
  name: string;
  status: ChatTaskStatus;
  statusText?: string;
}

export interface ChatStep {
  id: string;
  title: string;
  status?: ChatTaskStatus;
  description?: ReactNode;
}

export interface ChainOfThoughtProps extends ChatSurfaceProps {
  steps: readonly ChatStep[];
}

export interface ModelSelectorProps extends SelectProps {
  accessibilityLabel?: string;
  placeholder?: string;
  triggerWebProps?: Omit<NonNullable<SelectTriggerProps['webProps']>, 'aria-label'>;
  triggerNativeProps?: Omit<NonNullable<SelectTriggerProps['nativeProps']>, 'accessibilityLabel'>;
}

export interface ApprovalCardProps extends ChatContentProps {
  title: string;
  status?: 'pending' | 'approved' | 'denied';
  statusText?: string;
  isBusy?: boolean;
  onApprove: () => void;
  onDeny: () => void;
  approveLabel?: string;
  denyLabel?: string;
}

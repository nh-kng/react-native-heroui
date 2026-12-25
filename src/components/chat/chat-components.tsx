import { useState, type ComponentType, type ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import type {
  ApprovalCardProps,
  ChainOfThoughtProps,
  ChatAttachmentProps,
  ChatContentProps,
  ChatConversationProps,
  ChatLoaderProps,
  ChatListViewProps,
  ChatMessageActionsProps,
  ChatMessageProps,
  ChatSourceProps,
  ChatTaskStatus,
  ChatToolProps,
  ModelSelectorProps,
  PromptInputProps,
  PromptSuggestionProps,
  ReasoningProps,
} from './chat.types.js';
import type {
  AccordionContentProps,
  AccordionIndicatorProps,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from '../accordion/accordion.types.js';
import type { ButtonProps } from '../button/button.types.js';
import type { LinkProps } from '../link/link.types.js';
import { isNativeMarkdownUrl } from '../markdown/markdown-policy.js';
import type {
  PressableFeedbackProps,
  PressableFeedbackHighlightProps,
} from '../pressable-feedback/pressable-feedback.types.js';
import type {
  SelectContentProps,
  SelectItemProps,
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
} from '../select/select.types.js';
import type { SpinnerProps } from '../spinner/spinner.types.js';
import type { TextAreaProps } from '../text-area/text-area.types.js';

type BlockProps = ChatContentProps & { announce?: boolean };
type PromptFieldProps = TextAreaProps & { label: string; submit: () => void };

interface ChatPrimitives {
  Accordion: ComponentType<AccordionProps> & {
    Item: ComponentType<AccordionItemProps>;
    Trigger: ComponentType<AccordionTriggerProps>;
    Indicator: ComponentType<AccordionIndicatorProps>;
    Content: ComponentType<AccordionContentProps>;
  };
  Block: ComponentType<BlockProps>;
  Text: ComponentType<{ children: ReactNode; className?: string; truncate?: boolean }>;
  RowCopy: ComponentType<{ children: ReactNode }>;
  PromptField: ComponentType<PromptFieldProps>;
  Button: ComponentType<ButtonProps>;
  Link: ComponentType<LinkProps>;
  PressableFeedback: ComponentType<PressableFeedbackProps> & {
    Highlight: ComponentType<PressableFeedbackHighlightProps>;
  };
  Select: ComponentType<SelectProps> & {
    Trigger: ComponentType<SelectTriggerProps>;
    Value: ComponentType<SelectValueProps>;
    Content: ComponentType<SelectContentProps>;
    Item: ComponentType<SelectItemProps>;
  };
  Spinner: ComponentType<SpinnerProps>;
}

const taskLabels: Record<ChatTaskStatus, string> = {
  pending: 'Pending',
  running: 'In progress',
  completed: 'Completed',
  failed: 'Failed',
};

const row = 'flex flex-row flex-wrap items-center gap-2';
const panel = 'flex flex-col gap-2 rounded-xl border border-border bg-surface p-3';
const heading = 'text-sm font-semibold text-foreground';
const muted = 'text-sm text-muted';
const reasoningKey = 'reasoning';

export function createChatComponents({
  Accordion,
  Block,
  Text,
  RowCopy,
  PromptField,
  Button,
  Link,
  PressableFeedback,
  Select,
  Spinner,
}: ChatPrimitives) {
  function ChatConversation({
    children,
    header,
    composer,
    className,
    ...props
  }: ChatConversationProps) {
    return (
      <Block {...props} className={twMerge('flex min-h-0 flex-1 flex-col gap-3', className)}>
        {header != null && <Block>{header}</Block>}
        <Block className="flex min-h-0 flex-1 flex-col">{children}</Block>
        {composer != null && <Block>{composer}</Block>}
      </Block>
    );
  }

  function ChatListView({
    threads,
    selectedId,
    onSelect,
    density = 'regular',
    accessibilityLabel = 'Conversations',
    unreadLabel = 'Unread',
    emptyContent,
    className,
    webProps,
    nativeProps,
  }: ChatListViewProps) {
    return (
      <Block
        className={twMerge('flex flex-col gap-1', className)}
        webProps={{ ...webProps, role: 'list', 'aria-label': accessibilityLabel }}
        nativeProps={{ ...nativeProps, role: 'list', accessibilityLabel }}>
        {threads.length === 0 && emptyContent}
        {threads.map(({ id, title, preview, metadata, isUnread, isDisabled }) => {
          const selected = id === selectedId;
          const description = [title, isUnread ? unreadLabel : null, preview, metadata]
            .filter(Boolean)
            .join(', ');
          return (
            <Block key={id} webProps={{ role: 'listitem' }}>
              <PressableFeedback
                className={twMerge(
                  'flex min-h-11 w-full flex-row items-center gap-3 rounded-lg px-3 text-left',
                  density === 'regular' && 'py-2',
                  selected && 'bg-accent-soft'
                )}
                isDisabled={isDisabled}
                onPress={() => onSelect(id)}
                webProps={{ 'aria-current': selected || undefined, 'aria-label': description }}
                nativeProps={{
                  accessibilityRole: 'button',
                  accessibilityLabel: description,
                  'aria-selected': selected,
                }}>
                <PressableFeedback.Highlight />
                <RowCopy>
                  <Text
                    className={twMerge(heading, !isUnread && !selected && 'font-medium')}
                    truncate>
                    {title}
                  </Text>
                  {density === 'regular' && preview && (
                    <Text className="block text-xs text-muted" truncate>
                      {preview}
                    </Text>
                  )}
                </RowCopy>
                {(isUnread || (density === 'regular' && metadata)) && (
                  <Text className="text-xs text-muted">{isUnread ? unreadLabel : metadata}</Text>
                )}
              </PressableFeedback>
            </Block>
          );
        })}
      </Block>
    );
  }

  function ChatMessage({ role, author, actions, className, children, ...props }: ChatMessageProps) {
    const label = author ?? { user: 'You', assistant: 'Assistant', system: 'System' }[role];
    return (
      <Block
        {...props}
        className={twMerge(
          'flex max-w-full flex-col gap-2 rounded-xl px-3 py-2',
          role === 'user' ? 'self-end bg-accent-soft' : 'self-start bg-surface-secondary',
          className
        )}>
        <Text className={heading}>{label}</Text>
        {typeof children === 'string' ? (
          <Text className="text-foreground">{children}</Text>
        ) : (
          children
        )}
        {actions}
      </Block>
    );
  }

  function ChatMessageActions({ actions, className, ...props }: ChatMessageActionsProps) {
    return (
      <Block {...props} className={twMerge(row, className)}>
        {actions.map(({ id, label, onPress, isDisabled }) => (
          <Button key={id} size="sm" variant="ghost" isDisabled={isDisabled} onPress={onPress}>
            {label}
          </Button>
        ))}
      </Block>
    );
  }

  function ChatLoader({ label = 'Preparing a response', className, ...props }: ChatLoaderProps) {
    return (
      <Block {...props} announce className={twMerge(row, className)}>
        <Block
          webProps={{ 'aria-hidden': true }}
          nativeProps={{ importantForAccessibility: 'no-hide-descendants' }}>
          <Spinner size="sm" />
        </Block>
        <Text className={muted}>{label}</Text>
      </Block>
    );
  }

  function PromptInput({
    value,
    defaultValue = '',
    onValueChange,
    onSubmit,
    onStop,
    isBusy = false,
    isDisabled = false,
    allowEmpty = false,
    placeholder,
    accessibilityLabel = 'Message',
    submitLabel = 'Send',
    stopLabel = 'Stop',
    attachments,
    actions,
    inputWebProps,
    inputNativeProps,
    className,
    ...props
  }: PromptInputProps) {
    const [draft, setDraft] = useState(defaultValue);
    const text = value ?? draft;
    const canSubmit = !isDisabled && !isBusy && (allowEmpty || text.trim().length > 0);

    function changeText(next: string) {
      if (value === undefined) setDraft(next);
      onValueChange?.(next);
    }

    function submit() {
      if (!canSubmit) return;
      onSubmit(text.trim());
      if (value === undefined) changeText('');
    }

    return (
      <Block {...props} className={twMerge(panel, className)}>
        {attachments}
        <PromptField
          label={accessibilityLabel}
          submit={submit}
          value={text}
          onChangeText={changeText}
          isDisabled={isDisabled}
          placeholder={placeholder}
          webProps={inputWebProps}
          nativeProps={inputNativeProps}
        />
        <Block className={twMerge(row, 'justify-end')}>
          {actions}
          {isBusy && onStop ? (
            <Button size="sm" variant="secondary" onPress={onStop} isDisabled={isDisabled}>
              {stopLabel}
            </Button>
          ) : (
            <Button size="sm" onPress={submit} isDisabled={!canSubmit}>
              {submitLabel}
            </Button>
          )}
        </Block>
      </Block>
    );
  }

  function PromptSuggestion({ label, onPress, ...props }: PromptSuggestionProps) {
    return (
      <Button {...props} size="sm" variant="secondary" onPress={() => onPress(label)}>
        {label}
      </Button>
    );
  }

  function ChatAttachment({
    name,
    detail,
    status = 'ready',
    statusText,
    onOpen,
    onRemove,
    removeLabel = `Remove ${name}`,
    className,
    ...props
  }: ChatAttachmentProps) {
    const statusLabel =
      statusText ?? { ready: '', uploading: 'Uploading', failed: 'Upload failed' }[status];
    return (
      <Block {...props} className={twMerge(panel, row, className)}>
        {onOpen ? (
          <Button size="sm" variant="ghost" onPress={onOpen}>
            {name}
          </Button>
        ) : (
          <Text className={heading}>{name}</Text>
        )}
        {detail && <Text className={muted}>{detail}</Text>}
        {statusLabel && (
          <Block announce>
            <Text className={muted}>{statusLabel}</Text>
          </Block>
        )}
        {onRemove && (
          <Button size="sm" variant="ghost" onPress={onRemove}>
            {removeLabel}
          </Button>
        )}
      </Block>
    );
  }

  function ChatSource({
    title,
    href,
    description,
    onNavigate,
    className,
    ...props
  }: ChatSourceProps) {
    return (
      <Block {...props} className={twMerge(panel, className)}>
        {isNativeMarkdownUrl(href) ? (
          <Link href={href} onNavigate={onNavigate}>
            {title}
          </Link>
        ) : (
          <Text className={heading}>{title}</Text>
        )}
        {description && <Text className={muted}>{description}</Text>}
      </Block>
    );
  }

  function Reasoning({
    title = 'Reasoning',
    children,
    isExpanded,
    defaultExpanded,
    onExpandedChange,
    className,
    ...props
  }: ReasoningProps) {
    return (
      <Block
        {...props}
        className={twMerge('flex flex-col overflow-hidden rounded-2xl bg-surface', className)}>
        <Accordion
          expandedKeys={
            isExpanded === undefined ? undefined : new Set(isExpanded ? [reasoningKey] : [])
          }
          defaultExpandedKeys={defaultExpanded ? new Set([reasoningKey]) : undefined}
          onExpandedChange={(keys) => onExpandedChange?.(keys.has(reasoningKey))}>
          <Accordion.Item value={reasoningKey}>
            <Accordion.Trigger>
              <Text className={heading}>{title}</Text>
              <Accordion.Indicator />
            </Accordion.Trigger>
            <Accordion.Content>{children}</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </Block>
    );
  }

  function ChatTool({
    name,
    status,
    statusText = taskLabels[status],
    title,
    ...props
  }: ChatToolProps) {
    return <Reasoning {...props} title={title ?? `${name} · ${statusText}`} />;
  }

  function ChainOfThought({ steps, className, ...props }: ChainOfThoughtProps) {
    return (
      <Block {...props} className={twMerge('flex flex-col gap-2', className)}>
        {steps.map(({ id, title, status, description }, index) => (
          <Block key={id} className="flex flex-col gap-1 border-l border-border pl-3">
            <Text className={heading}>
              {index + 1}. {title}
            </Text>
            {status && <Text className={muted}>{taskLabels[status]}</Text>}
            {typeof description === 'string' ? (
              <Text className={muted}>{description}</Text>
            ) : (
              description
            )}
          </Block>
        ))}
      </Block>
    );
  }

  function ModelSelector({
    accessibilityLabel = 'Model',
    placeholder = 'Select a model',
    triggerWebProps,
    triggerNativeProps,
    children,
    ...props
  }: ModelSelectorProps) {
    return (
      <Select {...props}>
        <Select.Trigger
          webProps={{ ...triggerWebProps, 'aria-label': accessibilityLabel }}
          nativeProps={{ ...triggerNativeProps, accessibilityLabel }}>
          <Select.Value placeholder={placeholder} />
        </Select.Trigger>
        <Select.Content>
          {children ?? props.items.map((model) => <Select.Item key={model.value} {...model} />)}
        </Select.Content>
      </Select>
    );
  }

  function ApprovalCard({
    title,
    children,
    status = 'pending',
    statusText,
    isBusy = false,
    onApprove,
    onDeny,
    approveLabel = 'Approve',
    denyLabel = 'Deny',
    className,
    ...props
  }: ApprovalCardProps) {
    return (
      <Block {...props} className={twMerge(panel, className)}>
        <Text className={heading}>{title}</Text>
        {typeof children === 'string' ? <Text className={muted}>{children}</Text> : children}
        {status === 'pending' ? (
          <Block className={row}>
            <Button size="sm" variant="secondary" isDisabled={isBusy} onPress={onDeny}>
              {denyLabel}
            </Button>
            <Button size="sm" isDisabled={isBusy} onPress={onApprove}>
              {approveLabel}
            </Button>
          </Block>
        ) : (
          <Block announce>
            <Text className={muted}>
              {statusText ?? (status === 'approved' ? 'Approved' : 'Denied')}
            </Text>
          </Block>
        )}
      </Block>
    );
  }

  return {
    ChatConversation,
    ChatListView,
    ChatMessage,
    ChatMessageActions,
    ChatLoader,
    PromptInput,
    PromptSuggestion,
    ChatAttachment,
    ChatSource,
    ChatTool,
    Reasoning,
    ChainOfThought,
    ModelSelector,
    ApprovalCard,
  };
}

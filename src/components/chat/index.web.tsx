import { useId } from 'react';
import { twMerge } from 'tailwind-merge';

import { createChatComponents } from './chat-components.js';
import { ChatMessageList } from './chat-message-list.web.js';
import type { CodeBlockProps } from './chat.types.js';
import { CodeBlock as MarkdownCodeBlock } from '../../primitives/web/components/markdown/markdown.js';
import { Button } from '../button/index.web.js';
import { Disclosure } from '../disclosure/index.web.js';
import { Link } from '../link/index.web.js';
import { markdownContext } from '../markdown/markdown-policy.js';
import { PressableFeedback } from '../pressable-feedback/index.web.js';
import { Select } from '../select/index.web.js';
import { Spinner } from '../spinner/index.web.js';
import { TextArea } from '../text-area/index.web.js';

export type * from './chat.types.js';
export { Markdown } from '../markdown/index.web.js';

const { ChatConversation: ConversationRoot, ...chatComponents } = createChatComponents({
  Button,
  Disclosure,
  Link,
  PressableFeedback,
  Select,
  Spinner,
  Block: ({ children, className, webProps, announce }) => (
    <div {...webProps} className={className} role={announce ? 'status' : webProps?.role}>
      {children}
    </div>
  ),
  Text: ({ children, className, truncate }) => (
    <span className={twMerge(truncate && 'block truncate', className)}>{children}</span>
  ),
  RowCopy: ({ children }) => <span className="flex min-w-0 flex-1 flex-col">{children}</span>,
  PromptField: ({ label, submit, webProps, ...props }) => (
    <TextArea
      {...props}
      webProps={{
        rows: 2,
        ...webProps,
        'aria-label': label,
        onKeyDown(event) {
          webProps?.onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            event.nativeEvent.isComposing ||
            event.repeat ||
            event.key !== 'Enter' ||
            event.shiftKey ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
          )
            return;
          event.preventDefault();
          submit();
        },
      }}
    />
  ),
});

export const ChatConversation = Object.assign(ConversationRoot, { Messages: ChatMessageList });

export const {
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
} = chatComponents;

export function CodeBlock({ children, language, className, ...options }: CodeBlockProps) {
  const id = useId();
  return (
    <div className={className}>
      <MarkdownCodeBlock
        context={{ ...markdownContext(children, id, true), language }}
        options={{ ...options, children }}
      />
    </div>
  );
}

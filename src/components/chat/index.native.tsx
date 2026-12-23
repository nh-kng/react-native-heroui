import { useId } from 'react';
import { View } from 'react-native';

import { createChatComponents } from './chat-components.js';
import { ChatMessageList } from './chat-message-list.native.js';
import type { CodeBlockProps } from './chat.types.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import { CodeBlock as MarkdownCodeBlock } from '../../primitives/native/components/markdown/lib/ast-renderer.js';
import { Button } from '../button/index.native.js';
import { Disclosure } from '../disclosure/index.native.js';
import { Link } from '../link/index.native.js';
import { markdownContext } from '../markdown/markdown-policy.js';
import { PressableFeedback } from '../pressable-feedback/index.native.js';
import { Select } from '../select/index.native.js';
import { Spinner } from '../spinner/index.native.js';
import { TextArea } from '../text-area/index.native.js';

export type * from './chat.types.js';
export { Markdown } from '../markdown/index.native.js';

const { ChatConversation: ConversationRoot, ...chatComponents } = createChatComponents({
  Button,
  Disclosure,
  Link,
  PressableFeedback,
  Select,
  Spinner,
  Block: ({ children, className, nativeProps, announce }) => (
    <View
      {...nativeProps}
      className={className}
      accessibilityLiveRegion={announce ? 'polite' : nativeProps?.accessibilityLiveRegion}>
      {children}
    </View>
  ),
  Text: ({ children, className, truncate }) => (
    <HeroText className={className} numberOfLines={truncate ? 1 : undefined}>
      {children}
    </HeroText>
  ),
  RowCopy: ({ children }) => <View className="flex min-w-0 flex-1 flex-col">{children}</View>,
  PromptField: ({ label, nativeProps, ...props }) => (
    <TextArea {...props} nativeProps={{ ...nativeProps, accessibilityLabel: label }} />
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
    <View className={className}>
      <MarkdownCodeBlock
        context={{ ...markdownContext(children, id, true), language }}
        options={{ ...options, children }}
      />
    </View>
  );
}

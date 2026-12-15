import { ChatConversation, Markdown } from '@nh-kng/react-native-heroui';
import {
  ChatListView,
  ChatMessage,
  CodeBlock,
  ModelSelector,
  PromptInput,
} from '@nh-kng/react-native-heroui/chat';

const messages = [{ id: 'welcome', text: 'Hello' }];

export const chatContract = (
  <ChatConversation
    header={
      <>
        <ChatListView
          threads={[{ id: 'test', title: 'Test' }]}
          onSelect={(id) => id.toUpperCase()}
        />
        <ModelSelector items={[{ value: 'test', label: 'Test' }]} />
      </>
    }
    composer={
      <PromptInput
        onSubmit={(prompt) => prompt.toUpperCase()}
        inputNativeProps={{ placeholderTextColor: 'grey' }}
        inputWebProps={{ rows: 3 }}
      />
    }>
    <ChatConversation.Messages
      items={messages}
      renderItem={(message) => (
        <ChatMessage role="assistant">
          <Markdown>{message.text}</Markdown>
          <CodeBlock
            onCopyCode={(context) => {
              context.source.toUpperCase();
            }}>
            const value = 1;
          </CodeBlock>
        </ChatMessage>
      )}
    />
  </ChatConversation>
);

const Messages = ChatConversation.Messages;
// @ts-expect-error List items require stable string IDs.
export const invalidChatList = <Messages items={[{ id: 1 }]} renderItem={() => null} />;

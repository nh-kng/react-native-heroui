import { Icon, PressableFeedback, Typography, type IconName } from '@nh-kng/react-native-heroui';
import { Markdown } from '@nh-kng/react-native-heroui/chat';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import type { ThinkingBlock, ToolBlock } from './chat-response';

/** The legend browsers use for a `details` element without a `summary`. */
const defaultSummary = 'Details';

function toolIcon(summary: string): IconName {
  if (/search/i.test(summary)) return 'globe';
  return /notes/i.test(summary) ? 'file-text' : 'gear';
}

/** The work behind a reply: thinking reads as normal text, and tool calls nest inside it. */
export function ChatActivity({
  thinking,
  isStreaming,
}: {
  thinking: ThinkingBlock;
  isStreaming: boolean;
}) {
  const { summary, parts, isOpen, isComplete } = thinking;
  const isRunning = isStreaming && !isComplete;
  return (
    <Details
      summary={isComplete ? summary || defaultSummary : isRunning ? 'Working' : 'Stopped'}
      defaultOpen={isOpen || !isComplete}>
      <View className="pt-2">
        {parts.map((part, index) =>
          part.type === 'text' ? (
            <Markdown key={index} isStreaming={isRunning && index === parts.length - 1}>
              {part.text}
            </Markdown>
          ) : (
            <ToolCall key={index} tool={part} isRunning={isRunning && !part.isComplete} />
          )
        )}
      </View>
    </Details>
  );
}

function ToolCall({ tool, isRunning }: { tool: ToolBlock; isRunning: boolean }) {
  const { summary, steps, isOpen, isComplete } = tool;
  const icon = toolIcon(summary);
  return (
    <View className="mb-3">
      <Details
        icon={icon}
        summary={
          isComplete ? summary || defaultSummary : isRunning ? 'Using a tool' : 'Tool stopped'
        }
        defaultOpen={isOpen || !isComplete}>
        <View className="ms-1.5 gap-2 border-s border-border py-1 ps-[15px]">
          {steps.map((step, index) => (
            <View key={index} className="flex-row items-start gap-2">
              <View className="h-5 justify-center">
                <Icon
                  name={step.startsWith('Sent message') ? 'comment' : icon}
                  size="sm"
                  className="text-muted"
                />
              </View>
              <View className="min-w-0 flex-1">
                <Markdown
                  classNames={{ paragraph: 'mb-0 text-sm leading-5 text-muted' }}
                  isStreaming={isRunning && index === steps.length - 1}>
                  {step}
                </Markdown>
              </View>
            </View>
          ))}
        </View>
      </Details>
    </View>
  );
}

/** A plain disclosure row, without the Accordion's surface. */
function Details({
  icon,
  summary,
  defaultOpen,
  children,
}: {
  icon?: IconName;
  summary: string;
  /** Followed until the row is pressed, so work stays open while it runs and then folds away. */
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const [choice, setChoice] = useState<boolean>();
  const isOpen = choice ?? defaultOpen;
  return (
    <View>
      <PressableFeedback
        className="-ms-1.5 min-h-8 max-w-full flex-row items-center gap-2 self-start rounded-lg px-1.5"
        onPress={() => setChoice(!isOpen)}
        webProps={{ 'aria-expanded': isOpen }}
        nativeProps={{ accessibilityRole: 'button', 'aria-expanded': isOpen, hitSlop: 6 }}>
        {icon && <Icon name={icon} size="sm" className="text-muted" />}
        <Typography.Paragraph type="body-sm" color="muted" className="shrink">
          {summary}
        </Typography.Paragraph>
        <Icon name={isOpen ? 'chevron-down' : 'chevron-right'} size="xs" className="text-muted" />
      </PressableFeedback>
      {isOpen && children}
    </View>
  );
}

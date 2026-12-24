import { Button, Markdown, type MarkdownProps } from '@nh-kng/react-native-heroui';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

const charactersPerTick = 2;
const tickMs = 30;

/** Reveals `source` a few characters at a time, like tokens arriving from a model. */
function useTextStream(source: string) {
  const characters = Array.from(source);
  const total = characters.length;
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const isStreaming = started && count < total;

  useEffect(() => {
    if (!isStreaming) return;
    const timer = setInterval(
      () => setCount((value) => Math.min(value + charactersPerTick, total)),
      tickMs,
    );
    return () => clearInterval(timer);
  }, [isStreaming, total]);

  return {
    text: characters.slice(0, count).join(''),
    started,
    isStreaming,
    toggle: () => {
      setCount(0);
      setStarted(!started);
    },
  };
}

export function StreamingMarkdown({
  children,
  ...props
}: Omit<MarkdownProps, 'children' | 'isStreaming'> & { children: string }) {
  const { text, started, isStreaming, toggle } = useTextStream(children);
  return (
    <View className="min-h-56 w-full gap-4">
      <Button
        size="sm"
        variant={started ? 'secondary' : 'primary'}
        className="self-start"
        onPress={toggle}>
        <Button.Label>{started ? 'Reset' : 'Start streaming'}</Button.Label>
      </Button>
      <Markdown {...props} isStreaming={isStreaming}>
        {text}
      </Markdown>
    </View>
  );
}

export function streamingMarkdownCode(source: string) {
  const literal = source.replace(/[\\`]|\$\{/g, (match) => `\\${match}`);
  return `import { Button, Markdown } from '@nh-kng/react-native-heroui';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

const source = \`${literal}\`;

export function StreamingExample() {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const isStreaming = started && count < source.length;

  useEffect(() => {
    if (!isStreaming) return;
    const timer = setInterval(
      () => setCount((value) => Math.min(value + ${charactersPerTick}, source.length)),
      ${tickMs}
    );
    return () => clearInterval(timer);
  }, [isStreaming]);

  return (
    <View className="w-full gap-4">
      <Button
        size="sm"
        variant={started ? 'secondary' : 'primary'}
        className="self-start"
        onPress={() => {
          setCount(0);
          setStarted(!started);
        }}>
        <Button.Label>{started ? 'Reset' : 'Start streaming'}</Button.Label>
      </Button>
      <Markdown isStreaming={isStreaming}>{source.slice(0, count)}</Markdown>
    </View>
  );
}`;
}

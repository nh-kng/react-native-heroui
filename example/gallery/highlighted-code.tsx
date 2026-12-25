import {
  Button,
  Icon,
  type IconName,
  type MarkdownCodeBlockContext,
  type MarkdownCodeBlockPresentation,
  type MarkdownProps,
} from '@nh-kng/react-native-heroui';
import { Fragment, useEffect, useMemo, useState, type ComponentProps } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useUniwind } from 'uniwind';

import { copyCode } from './copy-code';
import { isHighlightable, tokenizeCode, type CodeScheme, type CodeTokens } from './syntax-highlight';

export const monospace = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
});

function useCodeScheme(): CodeScheme {
  return useUniwind().theme === 'dark' ? 'dark' : 'light';
}

/** Tokenizes `code` for the active appearance; `undefined` means render the plain text. */
export function useCodeTokens(code: string, language: string | undefined): CodeTokens | undefined {
  const scheme = useCodeScheme();
  const webTokens = useMemo(
    () => Platform.OS === 'web' ? tokenizeCode(code, language, scheme) : undefined,
    [code, language, scheme]
  );
  const [highlighted, setHighlighted] = useState<{
    code: string;
    language: string;
    scheme: CodeScheme;
    tokens: CodeTokens | undefined;
  }>();

  useEffect(() => {
    if (Platform.OS === 'web' || !isHighlightable(language)) return;
    const task = requestIdleCallback(() => {
      setHighlighted({ code, language, scheme, tokens: tokenizeCode(code, language, scheme) });
    });
    return () => cancelIdleCallback(task);
  }, [code, language, scheme]);

  if (Platform.OS === 'web') return webTokens;
  return highlighted?.code === code && highlighted.language === language && highlighted.scheme === scheme
    ? highlighted.tokens
    : undefined;
}

/** The colored spans of one source line, for nesting inside a `Text`. */
export function CodeTokenSpans({ tokens }: { tokens: CodeTokens[number] }) {
  return (
    <>
      {tokens.map((token, index) => (
        <Text key={index} style={token.color ? { color: token.color } : undefined}>
          {token.content}
        </Text>
      ))}
    </>
  );
}

/** Horizontal scroller for code. On web it takes keyboard focus while its content overflows. */
export function CodeScroll(
  props: Omit<ComponentProps<typeof ScrollView>, 'horizontal' | 'onLayout' | 'onContentSizeChange'>
) {
  const [width, setWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const isScrollable = Platform.OS === 'web' && width > 0 && contentWidth > width;
  return (
    <ScrollView
      {...props}
      {...(isScrollable && { tabIndex: 0, role: 'group', 'aria-label': 'Code' })}
      horizontal
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onContentSizeChange={setContentWidth}
    />
  );
}

const copyIcons = { idle: 'copy', copied: 'check', failed: 'xmark' } as const;

/** Icon button for a code-block corner. */
export function CodeActionButton({
  icon,
  label,
  onPress,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
}) {
  return (
    <Button
      isIconOnly
      size="sm"
      variant="tertiary"
      className="markdown__copy-button"
      webProps={{ 'aria-label': label }}
      nativeProps={{ accessibilityLabel: label, hitSlop: 6 }}
      onPress={onPress}>
      <Icon name={icon} size={16} className="text-muted" />
    </Button>
  );
}

/** Runs `onCopy` and briefly shows whether it succeeded; `subject` names what is copied. */
export function CodeCopyButton({
  subject = 'Code',
  onCopy,
}: {
  subject?: string;
  onCopy: () => Promise<void>;
}) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const labels = {
    idle: `Copy ${subject.toLowerCase()}`,
    copied: `${subject} copied`,
    failed: 'Copy failed',
  };

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  return (
    <CodeActionButton
      icon={copyIcons[copyState]}
      label={labels[copyState]}
      onPress={() => {
        onCopy().then(
          () => setCopyState('copied'),
          () => setCopyState('failed')
        );
      }}
    />
  );
}

function MarkdownHighlightedCode({
  context,
  presentation,
}: {
  context: MarkdownCodeBlockContext;
  presentation: MarkdownCodeBlockPresentation;
}) {
  const source = context.source.replace(/\n$/, '');
  const tokens = useCodeTokens(source, context.language);

  return (
    <View className={presentation.className}>
      <CodeBody source={source} tokens={tokens} presentation={presentation} />
      {presentation.showCopyButton && (
        <View className="markdown__code-copy">
          <CodeCopyButton onCopy={() => copyCode(context.source)} />
        </View>
      )}
    </View>
  );
}

const hiddenFromAccessibility = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
  'aria-hidden': true,
} as const;

/** Code text with optional line numbers; `paddingRight` reserves room for more than one corner button. */
export function CodeBody({
  source,
  tokens,
  presentation,
  paddingRight,
}: {
  source: string;
  tokens?: CodeTokens;
  presentation: MarkdownCodeBlockPresentation;
  paddingRight?: number;
}) {
  const lines = source.split('\n');
  const textStyle = [
    styles.code,
    { color: presentation.theme.foreground },
    paddingRight === undefined ? undefined : { paddingRight },
  ];
  const lineContent = (index: number) =>
    tokens?.[index]?.length ? <CodeTokenSpans tokens={tokens[index]} /> : lines[index] || ' ';
  const gutterWidth = String(lines.length).length * 8 + 16;

  if (presentation.wrapCodeLines && presentation.showLineNumbers) {
    return (
      <View style={styles.wrappedLines}>
        {lines.map((_, index) => (
          <View key={index} style={styles.row}>
            <Text
              {...hiddenFromAccessibility}
              className="markdown__code-line-number"
              style={[styles.code, styles.wrappedNumber, { minWidth: gutterWidth }]}>
              {index + 1}
            </Text>
            <Text selectable className="markdown__code-text" style={[textStyle, styles.wrappedLine]}>
              {lineContent(index)}
            </Text>
          </View>
        ))}
      </View>
    );
  }

  const text = (
    <Text selectable className="markdown__code-text" style={textStyle}>
      {lines.map((_, index) => (
        <Fragment key={index}>
          {index > 0 ? '\n' : null}
          {lineContent(index)}
        </Fragment>
      ))}
    </Text>
  );
  const body = presentation.wrapCodeLines ? (
    text
  ) : (
    <CodeScroll nestedScrollEnabled className="markdown__code-scroll" style={styles.fill}>
      {text}
    </CodeScroll>
  );
  if (!presentation.showLineNumbers) return body;
  return (
    <View style={styles.row}>
      <View {...hiddenFromAccessibility} style={[styles.gutter, { minWidth: gutterWidth }]}>
        {lines.map((_, index) => (
          <Text key={index} className="markdown__code-line-number" style={styles.code}>
            {index + 1}
          </Text>
        ))}
      </View>
      {body}
    </View>
  );
}

/**
 * `renderCodeBlock` hook for gallery Markdown: highlights the languages loaded in `syntax-highlight.ts`
 * and returns `undefined` for anything else so the package's default code block renders.
 */
export const renderHighlightedCodeBlock: NonNullable<MarkdownProps['renderCodeBlock']> = (
  context,
  presentation
) =>
  isHighlightable(context.language) ? (
    <MarkdownHighlightedCode context={context} presentation={presentation} />
  ) : undefined;

const styles = StyleSheet.create({
  code: { fontFamily: monospace },
  fill: { flex: 1, minWidth: 0 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  gutter: { paddingVertical: 14, paddingLeft: 16 },
  wrappedLines: { paddingVertical: 14 },
  wrappedNumber: { paddingLeft: 16 },
  wrappedLine: { flex: 1, minWidth: 0, paddingVertical: 0 },
});

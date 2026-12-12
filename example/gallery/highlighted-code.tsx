import {
  Button,
  type MarkdownCodeBlockContext,
  type MarkdownCodeBlockPresentation,
  type MarkdownProps,
} from '@nh-kng/react-native-heroui';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useUniwind } from 'uniwind';

import { copyCode } from './copy-code';
import { Icon } from './icons';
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
  return useMemo(() => tokenizeCode(code, language, scheme), [code, language, scheme]);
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

const copyLabels = { idle: 'Copy code', copied: 'Code copied', failed: 'Copy failed' };
const copyIcons = { idle: 'copy', copied: 'check', failed: 'close' } as const;

function MarkdownHighlightedCode({
  context,
  presentation,
}: {
  context: MarkdownCodeBlockContext;
  presentation: MarkdownCodeBlockPresentation;
}) {
  const source = context.source.replace(/\n$/, '');
  const tokens = useCodeTokens(source, context.language);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  return (
    <View className={presentation.className}>
      <CodeBody source={source} tokens={tokens} presentation={presentation} />
      {presentation.showCopyButton && (
        <View className="markdown__code-copy">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            className="markdown__copy-button"
            webProps={{ 'aria-label': copyLabels[copyState] }}
            nativeProps={{ accessibilityLabel: copyLabels[copyState], hitSlop: 6 }}
            onPress={() => {
              copyCode(context.source).then(
                () => setCopyState('copied'),
                () => setCopyState('failed')
              );
            }}>
            <Icon name={copyIcons[copyState]} size={16} tone="muted" />
          </Button>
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

function CodeBody({
  source,
  tokens,
  presentation,
}: {
  source: string;
  tokens: CodeTokens | undefined;
  presentation: MarkdownCodeBlockPresentation;
}) {
  const lines = source.split('\n');
  const textStyle = [styles.code, { color: presentation.theme.foreground }];
  const lineContent = (index: number) =>
    tokens?.[index]?.length ? <CodeTokenSpans tokens={tokens[index]} /> : lines[index] || ' ';
  const gutterWidth = String(lines.length).length * 9 + 12;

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
    <ScrollView
      horizontal
      nestedScrollEnabled
      className="markdown__code-scroll"
      style={styles.fill}>
      {text}
    </ScrollView>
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
  gutter: { paddingVertical: 12, paddingLeft: 12 },
  wrappedLines: { paddingVertical: 12 },
  wrappedNumber: { paddingLeft: 12 },
  wrappedLine: { flex: 1, minWidth: 0, paddingVertical: 0 },
});

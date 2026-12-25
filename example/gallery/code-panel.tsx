import { Icon } from '@nh-kng/react-native-heroui';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { copyCode } from './copy-code';
import { CodeScroll, CodeTokenSpans, monospace, useCodeTokens } from './highlighted-code';
import { Text } from './text';

const collapsedLines = 4;

/** Mirrors the HeroUI docs code block: a short excerpt with "View code", expanding to numbered source. */
export function CodePanel({
  code,
  language = 'tsx',
  isCollapsible = true,
}: {
  code: string;
  language?: string;
  /** Pass false where the code stands alone, without a preview above it, to always show all of it. */
  isCollapsible?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const source = code.replace(/^\n+|\s+$/g, '');
  const lines = source.split('\n');
  const tokens = useCodeTokens(source, language);
  const collapsible = isCollapsible && lines.length > collapsedLines;
  const visible = expanded || !collapsible ? lines : lines.slice(0, collapsedLines);
  const gutterWidth = String(lines.length).length * 9 + 8;
  const copyVisible = Platform.OS !== 'web' || hovered || focused || copyState !== 'idle';

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  return (
    <Pressable
      accessible={false}
      focusable={false}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      className={`px-3 pt-4 ${collapsible ? 'pb-2' : 'pb-3'}`}>
      <View className="flex-row">
        <View style={{ width: gutterWidth }}>
          {visible.map((_, index) => (
            <Text
              key={index}
              className="text-right text-border-tertiary"
              style={styles.line}
              accessibilityElementsHidden
              importantForAccessibility="no"
              aria-hidden>
              {index + 1}
            </Text>
          ))}
        </View>
        <CodeScroll
          className="markdown__code-scroll flex-1 ios:mr-8 android:mr-8"
          contentContainerStyle={styles.code}>
          <View>
            {visible.map((line, index) => (
              <Text
                key={index}
                className="text-foreground"
                style={styles.line}
                selectable>
                {tokens?.[index]?.length ? <CodeTokenSpans tokens={tokens[index]} /> : line || ' '}
              </Text>
            ))}
          </View>
        </CodeScroll>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          copyState === 'copied'
            ? 'Code copied'
            : copyState === 'failed'
              ? 'Copy failed'
              : 'Copy code'
        }
        onPress={() => {
          copyCode(source).then(
            () => setCopyState('copied'),
            () => setCopyState('failed')
          );
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="absolute right-3 top-3 rounded-full p-1.5 active:bg-default web:hover:bg-default"
        style={{ opacity: copyVisible ? 1 : 0 }}
        hitSlop={6}>
        <Icon name={copyState === 'copied' ? 'check' : 'copy'} size={16} className="text-muted" />
      </Pressable>
      {collapsible && (
        <View
          className="items-center"
          pointerEvents="box-none"
          style={styles.toggle}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded }}
            onPress={() => setExpanded((value) => !value)}
            className="flex-row items-center gap-1 rounded-full bg-background px-3 py-1.5">
            <Text className="text-xs font-medium text-foreground">
              {expanded ? 'Hide code' : 'View code'}
            </Text>
            <Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={12} />
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  line: { fontFamily: monospace, fontSize: 13, lineHeight: 24 },
  code: { paddingLeft: 16, paddingRight: 40 },
  toggle: { marginTop: 4 },
});

import { useEffect } from 'react';
import { AccessibilityInfo, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { warnMissingClipboard, writeClipboardText } from './clipboard.js';
import { Button } from '../../../../../components/button/button.native.js';
import { markdownCopyIcons } from '../../../../../components/markdown/markdown-copy-icons.js';
import type {
  MarkdownCodeBlockContext,
  MarkdownProps,
} from '../../../../../components/markdown/markdown.types.js';
import {
  markdownCopyMessages,
  useMarkdownCopy,
} from '../../../../../components/markdown/use-markdown-copy.js';

export function MarkdownCopyButton({
  context,
  options,
  className,
}: {
  context: MarkdownCodeBlockContext;
  options: MarkdownProps;
  className: string;
}) {
  const { status, copy } = useMarkdownCopy(context, options, writeClipboardText);
  const muted = useCSSVariable('--color-muted');
  const message = markdownCopyMessages[status];
  const available = !!options.onCopyCode || !!writeClipboardText;

  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);

  useEffect(() => {
    if (!available) warnMissingClipboard();
  }, [available]);

  if (!available) return null;
  return (
    <View className="markdown__code-copy">
      <Button
        isIconOnly
        size="sm"
        variant="tertiary"
        className={className}
        isDisabled={!context.isComplete}
        onPress={copy}
        nativeProps={{ accessibilityLabel: 'Copy code', hitSlop: 6 }}>
        <Svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke={typeof muted === 'string' ? muted : undefined}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          accessible={false}>
          {markdownCopyIcons[status].map((d) => (
            <Path key={d} d={d} />
          ))}
        </Svg>
      </Button>
    </View>
  );
}

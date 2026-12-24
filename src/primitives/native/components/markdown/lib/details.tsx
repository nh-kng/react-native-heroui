import { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { markdownStructure } from './styles.js';

/** Collapsible section for an HTML `details` element. */
export function MarkdownDetails({
  summary,
  defaultOpen,
  children,
}: {
  summary: ReactNode;
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const muted = useCSSVariable('--color-muted');
  return (
    <View className="markdown__details">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
        hitSlop={8}
        onPress={() => setIsOpen((value) => !value)}
        style={[markdownStructure.row, { alignItems: 'center', gap: 4 }]}>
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
          <Path d={isOpen ? 'M6 9l6 6 6-6' : 'M9 5l7 7-7 7'} />
        </Svg>
        <View style={markdownStructure.content}>{summary}</View>
      </Pressable>
      {isOpen && <View className="markdown__details-body">{children}</View>}
    </View>
  );
}

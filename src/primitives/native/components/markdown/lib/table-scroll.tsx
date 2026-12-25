import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { markdownTableLayoutOffset } from '../../../../../components/markdown/markdown-table-scroll.js';
import { useIsRTL } from '../../../helpers/internal/hooks/use-is-rtl.js';
import type { ScrollViewRef as RNScrollViewRef } from '../../../helpers/internal/types/index.js';

/** Scrolls with the platform indicator in physical coordinates, so RTL tables can start at their right edge. */
export function MarkdownTableScroll({
  children,
  onViewportChange,
}: {
  children: ReactNode;
  onViewportChange: (width: number) => void;
}) {
  const isRTL = useIsRTL();
  const scrollRef = useRef<RNScrollViewRef>(null);
  const size = useRef({ viewport: 0, content: 0, offset: 0 });
  const previous = useRef<{ maximum: number; rtl: boolean } | null>(null);

  function restoreOffset() {
    const { viewport, content, offset } = size.current;
    if (viewport <= 0 || content <= 0) return;
    const maximum = Math.max(0, content - viewport);
    const position = markdownTableLayoutOffset(offset, maximum, isRTL, previous.current);
    previous.current = { maximum, rtl: isRTL };
    if (position === offset) return;
    size.current.offset = position;
    scrollRef.current?.scrollTo({ x: position, animated: false });
  }

  useEffect(restoreOffset, [isRTL]);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      nestedScrollEnabled
      style={{ direction: 'ltr' }}
      onLayout={({ nativeEvent: { layout } }) => {
        size.current.viewport = layout.width;
        restoreOffset();
        onViewportChange(layout.width);
      }}
      onContentSizeChange={(width) => {
        size.current.content = width;
        restoreOffset();
      }}
      onScroll={({ nativeEvent }) => {
        size.current.offset = nativeEvent.contentOffset.x;
      }}
      scrollEventThrottle={16}
      contentContainerStyle={{ minWidth: '100%' }}>
      <View style={{ direction: isRTL ? 'rtl' : 'ltr' }}>{children}</View>
    </ScrollView>
  );
}

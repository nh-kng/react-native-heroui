import type { ComponentRef } from 'react';
import { useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

import { isNearChatEnd } from './chat-scroll.js';
import type { ChatMessageListItem, ChatMessageListProps } from './chat.types.js';
import { Button } from '../button/index.native.js';

const padding = { padding: 8 };
const visibleContent = { minIndexForVisible: 0 };

function MessageGap() {
  return <View className="h-3" />;
}

export function ChatMessageList<T extends ChatMessageListItem>({
  items,
  renderItem,
  header,
  footer,
  emptyContent,
  followLatest = true,
  latestLabel = 'Jump to latest',
  accessibilityLabel = 'Messages',
  className,
  nativeProps,
  nativeListProps,
}: ChatMessageListProps<T>) {
  const listRef = useRef<ComponentRef<typeof FlatList<T>>>(null);
  const position = useRef({ content: 0, viewport: 0, offset: 0, atEnd: true });
  const [showLatest, setShowLatest] = useState(false);

  function jumpToLatest() {
    const current = position.current;
    if (!current.viewport) return;
    current.offset = Math.max(0, current.content - current.viewport);
    current.atEnd = true;
    listRef.current?.scrollToOffset({ offset: current.offset, animated: false });
    setShowLatest(false);
  }

  function updateLayout() {
    const { content, viewport, offset, atEnd } = position.current;
    if (followLatest && atEnd) jumpToLatest();
    else setShowLatest(!isNearChatEnd(content, viewport, offset));
  }

  return (
    <View {...nativeProps} className={twMerge('relative min-h-0 flex-1', className)}>
      <FlatList
        ItemSeparatorComponent={MessageGap}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        {...nativeListProps}
        ref={listRef}
        style={[{ flex: 1 }, nativeListProps?.style]}
        contentContainerStyle={[padding, nativeListProps?.contentContainerStyle]}
        data={items}
        renderItem={({ item, index }) => <View>{renderItem(item, index)}</View>}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header == null ? undefined : <View>{header}</View>}
        ListFooterComponent={footer == null ? undefined : <View>{footer}</View>}
        ListEmptyComponent={emptyContent == null ? undefined : <View>{emptyContent}</View>}
        accessibilityLabel={accessibilityLabel}
        maintainVisibleContentPosition={visibleContent}
        onLayout={({ nativeEvent }) => {
          position.current.viewport = nativeEvent.layout.height;
          updateLayout();
        }}
        onContentSizeChange={(_, height) => {
          position.current.content = height;
          updateLayout();
        }}
        onScroll={({ nativeEvent }) => {
          const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
          const atEnd = isNearChatEnd(
            contentSize.height,
            layoutMeasurement.height,
            contentOffset.y
          );
          position.current = {
            content: contentSize.height,
            viewport: layoutMeasurement.height,
            offset: contentOffset.y,
            atEnd,
          };
          setShowLatest(!atEnd);
        }}
      />
      {showLatest && (
        <Button
          className="absolute bottom-3 self-center"
          variant="secondary"
          size="sm"
          onPress={jumpToLatest}>
          {latestLabel}
        </Button>
      )}
    </View>
  );
}

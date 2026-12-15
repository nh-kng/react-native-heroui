import { useLayoutEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

import { isNearChatEnd } from './chat-scroll.js';
import type { ChatMessageListItem, ChatMessageListProps } from './chat.types.js';
import { Button } from '../button/index.web.js';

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
  webProps,
}: ChatMessageListProps<T>) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const atEnd = useRef(true);
  const [showLatest, setShowLatest] = useState(false);

  useLayoutEffect(() => {
    const list = viewport.current;
    const body = content.current;
    if (!list || !body) return;
    function updateLayout() {
      if (!list) return;
      if (followLatest && atEnd.current) list.scrollTop = list.scrollHeight;
      setShowLatest(!isNearChatEnd(list.scrollHeight, list.clientHeight, list.scrollTop));
    }
    updateLayout();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateLayout);
    observer.observe(list);
    observer.observe(body);
    return () => observer.disconnect();
  }, [followLatest]);

  return (
    <div className={twMerge('relative flex min-h-0 flex-1 flex-col', className)}>
      <div
        {...webProps}
        ref={viewport}
        className="min-h-0 flex-1 overflow-y-auto"
        role="region"
        aria-label={accessibilityLabel}
        tabIndex={webProps?.tabIndex ?? 0}
        onScroll={({ currentTarget: list }) => {
          atEnd.current = isNearChatEnd(list.scrollHeight, list.clientHeight, list.scrollTop);
          setShowLatest(!atEnd.current);
        }}>
        <div ref={content} className="flex flex-col gap-3 p-2">
          {header}
          {items.length === 0 && emptyContent}
          {items.map((item, index) => (
            <div key={item.id} className="flex flex-col">
              {renderItem(item, index)}
            </div>
          ))}
          {footer}
        </div>
      </div>
      {showLatest && (
        <Button
          className="absolute bottom-3 self-center shadow-sm"
          variant="secondary"
          size="sm"
          onPress={() => {
            const list = viewport.current;
            if (!list) return;
            atEnd.current = true;
            list.scrollTop = list.scrollHeight;
            list.focus({ preventScroll: true });
            setShowLatest(false);
          }}>
          {latestLabel}
        </Button>
      )}
    </div>
  );
}

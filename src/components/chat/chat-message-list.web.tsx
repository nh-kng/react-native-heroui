import { useLayoutEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

import { isFollowingChatEnd, isNearChatEnd } from './chat-scroll.js';
import type { ChatMessageListItem, ChatMessageListProps } from './chat.types.js';
import { Button } from '../button/index.web.js';
import { Icon } from '../icon/index.web.js';
import { ScrollShadow } from '../scroll-shadow/index.web.js';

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
  const lastOffset = useRef(0);
  const [showLatest, setShowLatest] = useState(false);

  useLayoutEffect(() => {
    const list = viewport.current;
    const body = content.current;
    if (!list || !body) return;
    function updateLayout() {
      if (!list) return;
      if (followLatest && atEnd.current) {
        list.scrollTop = list.scrollHeight;
        lastOffset.current = list.scrollTop;
      }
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
      <ScrollShadow
        ref={viewport}
        className="min-h-0 flex-1"
        webProps={{
          ...webProps,
          role: 'region',
          'aria-label': accessibilityLabel,
          tabIndex: webProps?.tabIndex ?? 0,
          onScroll({ currentTarget: list }) {
            const offset = list.scrollTop;
            atEnd.current = isFollowingChatEnd(
              followLatest && atEnd.current,
              isNearChatEnd(list.scrollHeight, list.clientHeight, offset),
              lastOffset.current,
              offset
            );
            lastOffset.current = offset;
            setShowLatest(!atEnd.current);
          },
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
      </ScrollShadow>
      {showLatest && (
        <div className="absolute bottom-3 self-center">
          <Button
            className="shadow-sm"
            isIconOnly
            webProps={{ 'aria-label': latestLabel }}
            variant="secondary"
            size="sm"
            onPress={() => {
              const list = viewport.current;
              if (!list) return;
              atEnd.current = true;
              list.scrollTop = list.scrollHeight;
              lastOffset.current = list.scrollTop;
              list.focus({ preventScroll: true });
              setShowLatest(false);
            }}>
            <Icon name="arrow-down" />
          </Button>
        </div>
      )}
    </div>
  );
}

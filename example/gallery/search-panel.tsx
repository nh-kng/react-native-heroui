import type { ComponentRef } from 'react';
import {
  Button,
  Icon,
  Kbd,
  Modal,
  PressableFeedback,
  SearchField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { FlatList, Platform, View } from 'react-native';

import { searchDocumentation } from './search-content';
import { pageKey, pageTitle, type PageId } from './sidebar';

const label = 'Search guides and components';
const isWeb = Platform.OS === 'web';
/** Keyboard navigation scrolls by index, which needs a fixed row height on web. */
const ROW_HEIGHT = 54;
const filters = ['All', 'Components', 'Guides'] as const;
type Filter = (typeof filters)[number];
type SearchRow = ReturnType<typeof searchDocumentation>[number];

function matchesFilter(page: PageId, filter: Filter) {
  return filter === 'All' || (page.kind === 'component') === (filter === 'Components');
}

export default function SearchPanel({ onSelect }: { onSelect: (page: PageId) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [active, setActive] = useState(0);
  const listRef = useRef<ComponentRef<typeof FlatList<SearchRow>>>(null);
  const phrase = useDeferredValue(query.trim());
  const results = useMemo(
    () => searchDocumentation(phrase).filter(({ page }) => matchesFilter(page, filter)),
    [phrase, filter]
  );

  const resetPosition = () => {
    setActive(0);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  };
  const moveTo = (index: number) => {
    if (!results.length) return;
    const next = (index + results.length) % results.length;
    setActive(next);
    listRef.current?.scrollToIndex({ index: next, viewPosition: 0.5, animated: false });
  };

  return (
    <View className="min-h-0 flex-1">
      <View className="flex-row items-center gap-3 border-b border-border/60 px-4 pb-3 web:py-1.5 web:pl-1 web:pr-3">
        <SearchField
          value={query}
          onChangeText={(value) => {
            setQuery(value);
            resetPosition();
          }}
          className="min-w-0 flex-1">
          <SearchField.Group className="web:h-11 web:w-full web:rounded-none web:border-0 web:bg-transparent web:shadow-none web:ring-0">
            <SearchField.SearchIcon />
            <SearchField.Input
              className="web:text-base"
              placeholder="What are you searching for?"
              webProps={{
                'aria-label': label,
                autoFocus: true,
                onKeyDown: (event) => {
                  if (event.nativeEvent.isComposing) return;
                  if (event.key === 'ArrowDown') moveTo(active + 1);
                  else if (event.key === 'ArrowUp') moveTo(active - 1);
                  else if (event.key === 'Enter' && results[active]) onSelect(results[active].page);
                  else return;
                  event.preventDefault();
                },
              }}
              nativeProps={{ accessibilityLabel: label, autoFocus: true, returnKeyType: 'search' }}
            />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <Modal.Close>
          <Button
            size="sm"
            variant={isWeb ? 'tertiary' : 'ghost'}
            webProps={{ 'aria-label': 'Close search' }}
            nativeProps={{ accessibilityLabel: 'Close search' }}>
            <Button.Label>{isWeb ? 'esc' : 'Cancel'}</Button.Label>
          </Button>
        </Modal.Close>
      </View>
      <View className="flex-row gap-1 px-3 pt-2">
        {filters.map((name) => {
          const selected = name === filter;
          return (
            <PressableFeedback
              key={name}
              onPress={() => {
                setFilter(name);
                resetPosition();
              }}
              webProps={{ 'aria-pressed': selected }}
              nativeProps={{ 'aria-selected': selected }}
              className={`rounded-full px-3 py-1.5 ${selected ? 'bg-default' : ''}`}>
              <PressableFeedback.Highlight />
              <Typography.Paragraph
                type="body-xs"
                weight="medium"
                color={selected ? 'default' : 'muted'}>
                {name}
              </Typography.Paragraph>
            </PressableFeedback>
          );
        })}
      </View>
      {!phrase && results.length > 0 && (
        <Typography.Paragraph type="body-xs" color="muted" weight="medium" className="px-5 pt-3">
          Suggested
        </Typography.Paragraph>
      )}
      <FlatList
        ref={listRef}
        className="heroui-scrollbar mt-2 min-h-0 flex-1"
        contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 8 }}
        data={results}
        extraData={active}
        getItemLayout={
          isWeb
            ? (_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index })
            : undefined
        }
        keyboardShouldPersistTaps="handled"
        keyExtractor={({ page }) => pageKey(page)}
        ListEmptyComponent={
          <Typography.Paragraph type="body-sm" color="muted" className="px-3 py-6 text-center">
            No matching pages.
          </Typography.Paragraph>
        }
        renderItem={({ item: { page, summary }, index }) => (
          <PressableFeedback
            onPress={() => onSelect(page)}
            webProps={{ onHoverStart: () => setActive(index) }}
            className={`w-full flex-row items-center gap-3 rounded-xl px-2.5 py-2 web:h-[54px] ${isWeb && index === active ? 'bg-default' : ''}`}>
            <PressableFeedback.Highlight />
            <View className="size-8 items-center justify-center rounded-lg bg-default">
              <Icon name={page.kind === 'component' ? 'code' : 'file'} size={16} className="text-muted" />
            </View>
            <View className="min-w-0 flex-1">
              <Typography.Paragraph
                type="body-sm"
                weight="medium"
                truncate
                className="web:leading-5">
                {pageTitle(page)}
              </Typography.Paragraph>
              <Typography.Paragraph
                type="body-xs"
                color="muted"
                truncate
                className="web:leading-[18px]">
                {summary}
              </Typography.Paragraph>
            </View>
          </PressableFeedback>
        )}
      />
      {isWeb && (
        <View className="flex-row items-center gap-4 border-t border-border/60 px-4 py-2 max-sm:hidden">
          <View className="flex-row items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <Typography.Paragraph type="body-xs" color="muted">
              Navigate
            </Typography.Paragraph>
          </View>
          <View className="flex-row items-center gap-1.5">
            <Kbd>↵</Kbd>
            <Typography.Paragraph type="body-xs" color="muted">
              Open
            </Typography.Paragraph>
          </View>
        </View>
      )}
    </View>
  );
}

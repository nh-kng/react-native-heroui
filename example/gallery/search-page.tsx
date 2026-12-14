import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import { Icon } from './icons';
import { GallerySearchField } from './navigation';
import { pagePath } from './routes';
import { pageGroup, pageKey, pageTitle, type PageId } from './sidebar';
import { searchDocumentation } from './search-content';

export default function SearchPage() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const [query, setQuery] = useState('');
  const filter = useDeferredValue(query.trim());
  const results = useMemo(() => searchDocumentation(filter), [filter]);

  const openResult = (page: PageId) => {
    const path = pagePath(page);
    if (path === from && router.canGoBack()) router.back();
    else router.replace(path);
  };

  return (
    <View className="w-full max-w-[720px] flex-1 self-center px-4 pt-6 md:px-8 md:pt-10">
      <Typography.Heading type="h1">Search documentation</Typography.Heading>
      <View className="py-4">
        <GallerySearchField
          autoFocus
          label="Search guides and components"
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        data={results}
        keyboardShouldPersistTaps="handled"
        keyExtractor={({ page }) => pageKey(page)}
        ListHeaderComponent={
          !filter ? (
            <Typography.Paragraph type="body-sm" color="muted" className="pb-2">
              Suggested pages
            </Typography.Paragraph>
          ) : null
        }
        ListEmptyComponent={
          <Typography.Paragraph color="muted">No matching pages.</Typography.Paragraph>
        }
        renderItem={({ item: { page, summary } }) => (
          <PressableFeedback
            onPress={() => openResult(page)}
            className="mb-2 flex-row items-center gap-3 rounded-2xl border border-separator bg-surface p-4">
            <PressableFeedback.Highlight />
            <View className="min-w-0 flex-1 gap-1">
              <Typography.Paragraph weight="semibold">{pageTitle(page)}</Typography.Paragraph>
              <Typography.Paragraph
                type="body-sm"
                color="muted"
                nativeProps={{ numberOfLines: 2 }}
                className="web:line-clamp-2">
                {summary}
              </Typography.Paragraph>
              <Typography.Paragraph type="body-xs" color="muted">
                {pageGroup(page)?.group}
              </Typography.Paragraph>
            </View>
            <Icon name="arrow-right" size={16} tone="muted" />
          </PressableFeedback>
        )}
      />
    </View>
  );
}

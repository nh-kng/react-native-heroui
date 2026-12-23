import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { useRouter } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, useWindowDimensions, View } from 'react-native';

import { FooterNavigation } from '../../gallery/footer-navigation';
import { Icon } from '../../gallery/icons';
import {
  GallerySearchField,
  matchesComponentName,
  SIDEBAR_BREAKPOINT,
  SIDEBAR_WIDTH,
} from '../../gallery/navigation';
import { pagePath } from '../../gallery/routes';
import { allComponents, componentDescription, sidebar, type PageId } from '../../gallery/sidebar';

type ComponentPage = Extract<PageId, { kind: 'component' }>;
type DirectoryRow = { key: string; heading: string } | { key: string; pages: ComponentPage[] };

export default function ComponentsRoute() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= SIDEBAR_BREAKPOINT;
  const availableWidth = wide ? width - SIDEBAR_WIDTH : width;
  const columns = availableWidth >= 840 ? 3 : availableWidth >= 550 ? 2 : 1;
  const [query, setQuery] = useState('');
  const filter = useDeferredValue(query.trim());
  const rows = useMemo(
    () =>
      sidebar.flatMap((section) =>
        section.groups.flatMap<DirectoryRow>((group) => {
          const pages = group.pages.filter(
            (page): page is ComponentPage =>
              page.kind === 'component' && matchesComponentName(page, filter)
          );
          if (!pages.length) return [];
          const groupRows: DirectoryRow[] = [{ key: `group-${group.title}`, heading: group.title }];
          for (let index = 0; index < pages.length; index += columns) {
            groupRows.push({ key: pages[index].id, pages: pages.slice(index, index + columns) });
          }
          return groupRows;
        })
      ),
    [columns, filter]
  );
  const openPage = (page: PageId) => router.push(pagePath(page));

  return (
    <View className="flex-1">
      <View className="w-full max-w-[892px] gap-3 self-center px-4 pb-4 pt-6 md:px-10 md:pt-10">
        <Typography.Heading type="h1">All Components</Typography.Heading>
        <Typography.Paragraph color="muted">
          Browse the components available in the React Native adapter.
        </Typography.Paragraph>
        <View className="w-full self-end pt-2 md:max-w-xs">
          <GallerySearchField label="Filter components" value={query} onChangeText={setQuery} />
        </View>
      </View>
      <FlatList
        className="flex-1"
        contentContainerStyle={{
          width: '100%',
          maxWidth: 892,
          alignSelf: 'center',
          paddingHorizontal: wide ? 40 : 16,
          paddingBottom: 64,
        }}
        data={rows}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Typography.Paragraph color="muted">No components found.</Typography.Paragraph>
        }
        ListFooterComponent={<FooterNavigation page={allComponents} onSelect={openPage} />}
        renderItem={({ item }) =>
          'heading' in item ? (
            <View className="pb-3 pt-5">
              <Typography.Heading type="h2">{item.heading}</Typography.Heading>
            </View>
          ) : (
            <View className="flex-row gap-3 pb-3">
              {item.pages.map((page) => (
                <PressableFeedback
                  key={page.id}
                  onPress={() => openPage(page)}
                  className="min-w-0 flex-1 gap-2 rounded-2xl border border-separator bg-surface p-4">
                  <PressableFeedback.Highlight />
                  <View className="flex-row items-center justify-between gap-2">
                    <Typography.Paragraph weight="semibold" className="min-w-0 flex-1">
                      {page.id}
                    </Typography.Paragraph>
                    <Icon name="arrow-right" size={14} tone="muted" />
                  </View>
                  <Typography.Paragraph type="body-sm" color="muted">
                    {componentDescription(page.id)}
                  </Typography.Paragraph>
                </PressableFeedback>
              ))}
              {Array.from({ length: columns - item.pages.length }, (_, index) => (
                <View key={index} className="flex-1 border border-transparent p-4" />
              ))}
            </View>
          )
        }
      />
    </View>
  );
}

import { Button, Typography } from '@nh-kng/react-native-heroui';
import { useRouter } from 'expo-router';
import { lazy, Suspense, useCallback } from 'react';
import { View } from 'react-native';

import { GuideSkeleton } from './guide-skeleton';
import { ExamplePageSkeleton } from './preview-skeleton';
import { pagePath } from './routes';
import type { PageId } from './sidebar';

const DocsPage = lazy(() => import('./gallery'));
const ComponentDocument = lazy(() => import('./component-document'));

export function DocsScreen({ page }: { page?: PageId }) {
  const router = useRouter();
  const onSelect = useCallback((next: PageId) => router.push(pagePath(next)), [router]);

  if (!page) {
    return (
      <View className="flex-1 items-center justify-center gap-4 p-6">
        <Typography.Heading type="h1">Page not found</Typography.Heading>
        <Button variant="secondary" onPress={() => router.navigate('/components')}>
          Browse components
        </Button>
      </View>
    );
  }

  return (
    <Suspense
      fallback={page.kind === 'guide' ? <GuideSkeleton id={page.id} /> : <ExamplePageSkeleton />}>
      {page.kind === 'component' ? (
        <ComponentDocument page={page} onSelect={onSelect} />
      ) : (
        <DocsPage page={page} onSelect={onSelect} />
      )}
    </Suspense>
  );
}

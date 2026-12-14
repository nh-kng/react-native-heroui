import { Stack, useLocalSearchParams } from 'expo-router';

import { DocsScreen } from '../../../../gallery/docs-screen';
import { pageAtPath } from '../../../../gallery/routes';
import { pageTitle } from '../../../../gallery/sidebar';

export default function DocumentRoute() {
  const { kind, slug } = useLocalSearchParams<{ kind: string; slug: string }>();
  const page = pageAtPath(`/docs/${kind}/${slug}`);

  return (
    <>
      <Stack.Screen options={{ title: page ? pageTitle(page) : 'Page not found' }} />
      <DocsScreen page={page} />
    </>
  );
}

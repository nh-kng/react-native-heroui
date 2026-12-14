import { useMemo } from 'react';
import { Platform } from 'react-native';

import { ComponentExamples } from './component-examples';
import { docsExampleSections } from './docs-examples';
import { isDocsComponentName } from './docs-examples/catalog';
import DocsPage from './gallery';
import type { PageId } from './sidebar';

export default function ComponentDocument({
  page,
  onSelect,
}: {
  page: Extract<PageId, { kind: 'component' }>;
  onSelect: (page: PageId) => void;
}) {
  const name = page.id;
  const sections = useMemo(
    () =>
      Platform.OS !== 'web' && isDocsComponentName(name) ? docsExampleSections(name) : undefined,
    [name]
  );

  return (
    <DocsPage page={page} onSelect={onSelect} sections={sections}>
      <ComponentExamples name={name} />
    </DocsPage>
  );
}

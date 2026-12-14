import { docsExamples, isDocsComponentName } from './docs-examples/catalog';
import { limitations } from './docs-examples/limitations';
import { exampleNotes } from './docs-examples/notes';
import { apiReference } from './docs-examples/reference/api';
import {
  markdownBasics,
  markdownCodeBlocks,
  markdownCustomization,
  markdownLatex,
  markdownMermaid,
  markdownStreaming,
} from './examples/markdown-showcase';
import { guides } from './guides';
import { componentDescription, markdownPages, pageOrder, pageTitle, type PageId } from './sidebar';

const markdownSections = {
  'code-blocks': markdownCodeBlocks,
  latex: markdownLatex,
  mermaid: markdownMermaid,
  streaming: markdownStreaming,
  customization: markdownCustomization,
};

function searchableContent(page: PageId): string[] {
  if (page.kind === 'guide') {
    if (page.id === 'all-components')
      return ['Browse the React Native adapter component directory.'];
    const guide = guides[page.id];
    return [
      guide.description,
      guide.intro ?? '',
      ...guide.sections.flatMap(({ title, body }) => [title, body ?? '']),
    ];
  }
  if (page.kind === 'markdown') {
    return [
      markdownPages[page.id].description,
      ...markdownSections[page.id].flatMap(({ title, description, body, subsections }) => [
        title,
        description ?? '',
        body ?? '',
        ...(subsections ?? []).flatMap((entry) => [entry.title, entry.body]),
      ]),
    ];
  }
  const examples = isDocsComponentName(page.id) ? docsExamples[page.id].examples : [];
  const api = apiReference[page.id].flatMap((part) =>
    part.props.map((prop) => `${part.name} · ${prop.name} — ${prop.description}`)
  );
  return [
    componentDescription(page.id),
    ...examples.map(({ id, title }) =>
      [title, exampleNotes[id], limitations[id]].filter(Boolean).join(' · ')
    ),
    ...(page.id === 'Markdown'
      ? markdownBasics.flatMap(({ title, body }) => [title, body ?? ''])
      : []),
    ...api,
  ];
}

function normalize(text: string) {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const index = pageOrder.map((page) => ({
  page,
  title: normalize(pageTitle(page)),
  content: searchableContent(page).map((text) => {
    const plain = text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[\n\x60#*]+/g, ' ')
      .trim();
    return { text: plain, searchable: normalize(plain) };
  }),
}));

export function searchDocumentation(query: string) {
  const phrase = normalize(query);
  if (!phrase) {
    return index
      .filter(({ page }) => page.kind === 'guide')
      .map(({ page, content }) => ({ page, summary: content[0].text }));
  }

  const terms = phrase.split(' ');
  const hits = index.flatMap(({ page, title, content }) => {
    const nameMatches = title.replaceAll(' ', '').includes(phrase.replaceAll(' ', ''));
    const matches = content.filter(({ searchable }) =>
      terms.every((term) => searchable.includes(term))
    );
    if (
      !nameMatches &&
      !matches.length &&
      !terms.every(
        (term) =>
          title.includes(term) || content.some(({ searchable }) => searchable.includes(term))
      )
    ) {
      return [];
    }
    const summary = nameMatches ? content[0].text : (matches[0]?.text ?? content[0].text);
    return [
      { page, summary, rank: title === phrase ? 0 : nameMatches ? 1 : matches.length ? 2 : 3 },
    ];
  });

  return hits.sort((a, b) => a.rank - b.rank);
}

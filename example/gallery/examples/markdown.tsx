import { Markdown, Typography, type MarkdownProps } from '@nh-kng/react-native-heroui';
import { useState, type ComponentType } from 'react';
import { Platform, View } from 'react-native';

import { DocsHeading } from '../docs-page';
import { renderHighlightedCodeBlock } from '../highlighted-code';
import { renderTypesetMath } from '../markdown-math';
import { renderMermaidDiagram } from '../markdown-mermaid';
import { PreviewSection } from '../preview-section';
import type { MarkdownPageId } from '../sidebar';
import {
  markdownBasics,
  markdownCodeBlocks,
  markdownCustomization,
  markdownLatex,
  markdownMermaid,
  markdownShowcaseIntro,
  markdownStreaming,
  type MarkdownShowcaseSection,
} from './markdown-showcase';
import { StreamingMarkdown, streamingMarkdownCode } from './streaming-markdown';
import { Text } from '../text';

const callouts = `
> [!NOTE] Authentication
> Access tokens expire after **30 minutes**.
>
> Refresh your token before making [another request](https://heroui.com).
>
> - Store tokens securely.
> - Never expose credentials.

> [!TIP]
> Cache reusable data to reduce unnecessary requests.

> [!IMPORTANT]
> Read the migration guide before upgrading.

> [!WARNING] Be Careful
> Review this command before running it:
>
> \`\`\`sh
> npm install
> \`\`\`

> [!CAUTION]
> Deleting a token immediately revokes its access.

> This remains a regular blockquote.

> [!UNKNOWN]
> Unrecognized markers render as a gray default callout titled after the marker.
`;
const streamed = `## Getting started

Install the package, then wrap your app in the **provider**:

1. Add the dependency.
2. Import the stylesheet.
3. Render your first component.

\`\`\`tsx
import { Button } from '@nh-kng/react-native-heroui';

export function Save() {
  return <Button onPress={() => console.log('Saved')}>Save</Button>;
}
\`\`\`

> The copy button stays disabled until the code block is complete.
`;
const codeOptionsSource =
  '```ts\nexport async function loadProfile(id: string) {\n  const response = await fetch(`https://api.example.com/profiles/${id}?include=preferences,notifications,security`);\n  return response.json();\n}\n```';

function markdownCode(source: string) {
  const literal = source.replace(/[\\`]|\$\{/g, (match) => `\\${match}`);
  return `import { Markdown } from '@nh-kng/react-native-heroui';

const source = \`${literal}\`;

export function MarkdownExample() {
  return <Markdown>{source}</Markdown>;
}`;
}

const codeOptions = [
  { label: 'Default', props: {} },
  { label: 'Without line numbers', props: { showLineNumbers: false } },
  { label: 'Wrapped lines', props: { wrapCodeLines: true } },
  { label: 'Without a copy button', props: { showCopyButton: false } },
];

const slotSource = '# Make it yours\n\n> A local quote treatment.\n\nUse `theme tokens`.';
const slotOptions = [
  { label: 'Default', classNames: undefined },
  {
    label: 'Custom slots',
    classNames: {
      heading: 'text-accent',
      quote: 'rounded-lg bg-accent-soft py-2 pe-3',
      quoteBar: 'bg-accent',
      inlineCode: 'bg-accent-soft',
    },
  },
];

const codeOptionsCode = `import { Markdown, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const source = ${JSON.stringify(codeOptionsSource)};
const options = ${JSON.stringify(codeOptions, null, 2)};

export function CodeBlockOptions() {
  return (
    <View className="w-full gap-4">
      {options.map(({ label, props }) => (
        <View key={label} className="gap-2">
          <Typography.Paragraph weight="semibold">{label}</Typography.Paragraph>
          <Markdown {...props}>{source}</Markdown>
        </View>
      ))}
    </View>
  );
}`;

const slotsCode = `import { Markdown, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const source = ${JSON.stringify(slotSource)};
const options = ${JSON.stringify(slotOptions, null, 2)};

export function SlotCustomization() {
  return (
    <View className="w-full gap-4">
      {options.map(({ label, classNames }) => (
        <View key={label} className="gap-2">
          <Typography.Paragraph weight="semibold">{label}</Typography.Paragraph>
          <Markdown classNames={classNames}>{source}</Markdown>
        </View>
      ))}
    </View>
  );
}`;

const hooksCode = `import { Markdown, Typography } from '@nh-kng/react-native-heroui';
import { Platform, Text, View } from 'react-native';

export function RendererHooks() {
  return (
    <Markdown
      renderMath={({ source }, presentation) =>
        Platform.OS === 'web' ? (
          <span className={presentation.className}>Math source: {source}</span>
        ) : (
          <Text style={{ color: presentation.theme.accent }}>Math source: {source}</Text>
        )
      }
      renderMermaid={({ source }, presentation) => (
        <View className={presentation.className}>
          <Typography.Paragraph>Diagram source: {source}</Typography.Paragraph>
        </View>
      )}>
      {'Inline \\\\(x^2\\\\)\\n\\n\`\`\`mermaid\\ngraph LR; A-->B\\n\`\`\`'}
    </Markdown>
  );
}`;

type ShowcaseRenderers = Pick<MarkdownProps, 'renderMath' | 'renderMermaid'>;

function ShowcaseMarkdown({ children, ...renderers }: ShowcaseRenderers & { children: string }) {
  return (
    <Markdown {...renderers} renderCodeBlock={renderHighlightedCodeBlock}>
      {children}
    </Markdown>
  );
}

function MarkdownShowcase({
  sections,
  isStreamed = false,
  ...renderers
}: ShowcaseRenderers & {
  sections: readonly MarkdownShowcaseSection[];
  /** Adds a Start streaming button to each subsection and reveals its text gradually. */
  isStreamed?: boolean;
}) {
  return sections.map((section) =>
    section.subsections ? (
      <View key={section.title} className="gap-6">
        <DocsHeading level={2}>{section.title}</DocsHeading>
        {section.description ? (
          <Typography.Paragraph type="body-sm" color="muted">
            {section.description}
          </Typography.Paragraph>
        ) : null}
        {section.subsections.map((subsection) => (
          <PreviewSection
            key={subsection.title}
            title={subsection.title}
            level={3}
            code={
              isStreamed
                ? streamingMarkdownCode(subsection.body.trim())
                : markdownCode(subsection.body)
            }>
            {isStreamed ? (
              <StreamingMarkdown {...renderers} renderCodeBlock={renderHighlightedCodeBlock}>
                {subsection.body.trim()}
              </StreamingMarkdown>
            ) : (
              <ShowcaseMarkdown {...renderers}>{subsection.body}</ShowcaseMarkdown>
            )}
          </PreviewSection>
        ))}
      </View>
    ) : (
      <PreviewSection
        key={section.title}
        title={section.title}
        code={markdownCode(section.body ?? '')}>
        <ShowcaseMarkdown {...renderers}>{section.body ?? ''}</ShowcaseMarkdown>
      </PreviewSection>
    ),
  );
}

export function MarkdownExamples() {
  return (
    <>
      <PreviewSection title="Themed defaults" code={markdownCode(markdownShowcaseIntro)}>
        <ShowcaseMarkdown>{markdownShowcaseIntro}</ShowcaseMarkdown>
      </PreviewSection>
      <MarkdownShowcase sections={markdownBasics} />
      <PreviewSection title="Markdown callouts" code={markdownCode(callouts)}>
        <Typography.Paragraph type="body-sm" color="muted">
          GitHub-style alerts use HeroUI surfaces and semantic colors. The gallery uses Shiki to
          highlight fenced code via renderCodeBlock. The snippet shows the default renderer.
        </Typography.Paragraph>
        <ShowcaseMarkdown>{callouts}</ShowcaseMarkdown>
      </PreviewSection>
    </>
  );
}

function MarkdownCodeBlockExamples() {
  return (
    <>
      <Typography.Paragraph type="body-sm" color="muted">
        The gallery passes Shiki to renderCodeBlock for syntax highlighting. The snippets use the
        package’s default renderer.
      </Typography.Paragraph>
      <MarkdownShowcase sections={markdownCodeBlocks} />
      <PreviewSection title="Code block options" code={codeOptionsCode}>
        <Typography.Paragraph type="body-sm" color="muted">
          Line numbers are shown by default and long lines scroll horizontally; wrapping keeps each
          number aligned with the first row of its line.
        </Typography.Paragraph>
        <View className="w-full gap-4">
          {codeOptions.map(({ label, props }) => (
            <View key={label} className="gap-2">
              <Typography.Paragraph weight="semibold">{label}</Typography.Paragraph>
              <Markdown {...props} renderCodeBlock={renderHighlightedCodeBlock}>
                {codeOptionsSource}
              </Markdown>
            </View>
          ))}
        </View>
      </PreviewSection>
    </>
  );
}

function MarkdownLatexExamples() {
  return <MarkdownShowcase sections={markdownLatex} renderMath={renderTypesetMath} />;
}

function MarkdownMermaidExamples() {
  return <MarkdownShowcase sections={markdownMermaid} renderMermaid={renderMermaidDiagram} />;
}

function MarkdownStreamingExamples() {
  const [copied, setCopied] = useState('');
  return (
    <>
      <PreviewSection title="Streaming and copy service" code={streamingMarkdownCode(streamed)}>
        <StreamingMarkdown
          onCopyCode={Platform.OS === 'web' ? undefined : ({ source }) => setCopied(source)}
          onCopySuccess={() => {
            if (Platform.OS === 'web') setCopied('Browser clipboard updated');
          }}
          onCopyError={() => setCopied('Clipboard unavailable')}>
          {streamed}
        </StreamingMarkdown>
        <Typography.Paragraph type="body-sm" color="muted">
          {Platform.OS === 'web'
            ? 'Copy uses the browser clipboard when available.'
            : 'Native host callback simulation: onCopyCode replaces the system clipboard and stores the source below.'}
        </Typography.Paragraph>
        {!!copied && <Typography.Paragraph>{copied}</Typography.Paragraph>}
      </PreviewSection>
      <MarkdownShowcase sections={markdownStreaming} renderMath={renderTypesetMath} isStreamed />
    </>
  );
}

function MarkdownCustomizationExamples() {
  return (
    <>
      <PreviewSection title="Intentional slot customization" code={slotsCode}>
        <View className="w-full gap-4">
          {slotOptions.map(({ label, classNames }) => (
            <View key={label} className="gap-2">
              <Typography.Paragraph weight="semibold">{label}</Typography.Paragraph>
              <Markdown classNames={classNames}>{slotSource}</Markdown>
            </View>
          ))}
        </View>
      </PreviewSection>
      <PreviewSection title="Optional renderer hooks" code={hooksCode}>
        <Typography.Paragraph type="body-sm" color="muted">
          These local text previews demonstrate hook inputs; they are not a typesetter or diagram
          engine.
        </Typography.Paragraph>
        <Markdown
          renderMath={({ source }, presentation) =>
            Platform.OS === 'web' ? (
              <span className={presentation.className}>Math source: {source}</span>
            ) : (
              <Text style={{ color: presentation.theme.accent }}>Math source: {source}</Text>
            )
          }
          renderMermaid={({ source }, presentation) => (
            <View className={presentation.className}>
              <Typography.Paragraph>Diagram source: {source}</Typography.Paragraph>
            </View>
          )}>
          {'Inline \\(x^2\\)\n\n```mermaid\ngraph LR; A-->B\n```'}
        </Markdown>
      </PreviewSection>
      <Typography.Paragraph type="body-sm" color="muted">
        The nested example combines formatting with Shiki highlighting and typeset math from KaTeX
        on web and MathJax on native. The snippet uses the default renderers.
      </Typography.Paragraph>
      <MarkdownShowcase sections={markdownCustomization} renderMath={renderTypesetMath} />
    </>
  );
}

const markdownTopicExamples = {
  'code-blocks': MarkdownCodeBlockExamples,
  latex: MarkdownLatexExamples,
  mermaid: MarkdownMermaidExamples,
  streaming: MarkdownStreamingExamples,
  customization: MarkdownCustomizationExamples,
} satisfies Record<MarkdownPageId, ComponentType>;

export function MarkdownTopicExamples({ id }: { id: MarkdownPageId }) {
  const Examples = markdownTopicExamples[id];
  return <Examples />;
}

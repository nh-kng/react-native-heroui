import { Button, Markdown, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform, Text, View } from 'react-native';

import { DocsHeading } from '../docs-page';
import { renderHighlightedCodeBlock } from '../highlighted-code';
import { renderTypesetMath } from '../markdown-math';
import { renderMermaidDiagram } from '../markdown-mermaid';
import { PreviewSection } from '../preview-section';
import { markdownShowcaseIntro, markdownShowcaseSections } from './markdown-showcase';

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
const streamed = '```ts\nconst message = "Still arriving";\n```';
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

const codeOptionsCode = `import { Button, Markdown } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

const source = ${JSON.stringify(codeOptionsSource)};

export function CodeBlockOptions() {
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [wrapCodeLines, setWrapCodeLines] = useState(false);
  const [showCopyButton, setShowCopyButton] = useState(true);

  return (
    <>
      <View className="flex-row flex-wrap gap-2">
        <Button variant="secondary" onPress={() => setShowLineNumbers(!showLineNumbers)}>
          <Button.Label>{showLineNumbers ? 'Hide line numbers' : 'Show line numbers'}</Button.Label>
        </Button>
        <Button variant="secondary" onPress={() => setWrapCodeLines(!wrapCodeLines)}>
          <Button.Label>{wrapCodeLines ? 'No wrap' : 'Wrap lines'}</Button.Label>
        </Button>
        <Button variant="secondary" onPress={() => setShowCopyButton(!showCopyButton)}>
          <Button.Label>{showCopyButton ? 'Hide copy button' : 'Show copy button'}</Button.Label>
        </Button>
      </View>
      <Markdown
        showLineNumbers={showLineNumbers}
        wrapCodeLines={wrapCodeLines}
        showCopyButton={showCopyButton}>
        {source}
      </Markdown>
    </>
  );
}`;

const slotsCode = `import { Button, Markdown } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function SlotCustomization() {
  const [custom, setCustom] = useState(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setCustom(!custom)}>
        <Button.Label>Toggle slots</Button.Label>
      </Button>
      <Markdown
        classNames={
          custom
            ? {
                heading: 'text-accent',
                quote: 'bg-accent-soft border-accent',
                inlineCode: 'bg-accent-soft',
              }
            : undefined
        }>
        {'# Make it yours\\n\\n> A local quote treatment.\\n\\nUse \`theme tokens\`.'}
      </Markdown>
    </>
  );
}`;

const streamingCode = `import { Button, Markdown, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Platform } from 'react-native';

const streamed = '\`\`\`ts\\nconst message = "Still arriving";\\n\`\`\`';

export function StreamingAndCopy() {
  const [end, setEnd] = useState(18);
  const [copied, setCopied] = useState('');
  const done = end >= streamed.length;

  return (
    <>
      <Button
        variant="secondary"
        onPress={() => setEnd(done ? 18 : Math.min(streamed.length, end + 8))}>
        <Button.Label>{done ? 'Restart stream' : 'Append source'}</Button.Label>
      </Button>
      <Markdown
        isStreaming
        onCopyCode={Platform.OS === 'web' ? undefined : ({ source }) => setCopied(source)}
        onCopySuccess={() => {
          if (Platform.OS === 'web') setCopied('Browser clipboard updated');
        }}
        onCopyError={() => setCopied('Clipboard unavailable')}>
        {streamed.slice(0, end)}
      </Markdown>
      {!!copied && <Typography.Paragraph>{copied}</Typography.Paragraph>}
    </>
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

function ShowcaseMarkdown({ children }: { children: string }) {
  return (
    <Markdown
      renderCodeBlock={renderHighlightedCodeBlock}
      renderMath={renderTypesetMath}
      renderMermaid={renderMermaidDiagram}>
      {children}
    </Markdown>
  );
}

export function MarkdownExamples() {
  const [end, setEnd] = useState(18);
  const [copied, setCopied] = useState('');
  const [custom, setCustom] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [wrapCodeLines, setWrapCodeLines] = useState(false);
  const [showCopyButton, setShowCopyButton] = useState(true);
  return (
    <>
      <PreviewSection title="Themed defaults" code={markdownCode(markdownShowcaseIntro)}>
        <Typography.Paragraph type="body-sm" color="muted">
          Use Appearance to compare light and dark tokens. The package ships no syntax highlighter,
          math typesetter, or diagram engine: this page passes Shiki to renderCodeBlock, KaTeX (web)
          and MathJax (native) to renderMath, and Mermaid (web) to renderMermaid, which the snippets
          omit. Diagrams show readable source on native.
        </Typography.Paragraph>
        <ShowcaseMarkdown>{markdownShowcaseIntro}</ShowcaseMarkdown>
      </PreviewSection>
      {markdownShowcaseSections.map((section) =>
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
                code={markdownCode(subsection.body)}>
                <ShowcaseMarkdown>{subsection.body}</ShowcaseMarkdown>
              </PreviewSection>
            ))}
          </View>
        ) : (
          <PreviewSection
            key={section.title}
            title={section.title}
            code={markdownCode(section.body ?? '')}>
            <ShowcaseMarkdown>{section.body ?? ''}</ShowcaseMarkdown>
          </PreviewSection>
        ),
      )}
      <PreviewSection title="Markdown callouts" code={markdownCode(callouts)}>
        <Typography.Paragraph type="body-sm" color="muted">
          GitHub-style alerts use HeroUI surfaces and semantic colors. Use Appearance to compare light and dark modes.
        </Typography.Paragraph>
        <ShowcaseMarkdown>{callouts}</ShowcaseMarkdown>
      </PreviewSection>
      <PreviewSection title="Code block options" code={codeOptionsCode}>
        <Typography.Paragraph type="body-sm" color="muted">
          Line numbers are shown by default and long lines scroll horizontally; wrapping keeps each
          number aligned with the first row of its line.
        </Typography.Paragraph>
        <View className="flex-row flex-wrap gap-2">
          <Button variant="secondary" onPress={() => setShowLineNumbers(!showLineNumbers)}>
            <Button.Label>{showLineNumbers ? 'Hide line numbers' : 'Show line numbers'}</Button.Label>
          </Button>
          <Button variant="secondary" onPress={() => setWrapCodeLines(!wrapCodeLines)}>
            <Button.Label>{wrapCodeLines ? 'No wrap' : 'Wrap lines'}</Button.Label>
          </Button>
          <Button variant="secondary" onPress={() => setShowCopyButton(!showCopyButton)}>
            <Button.Label>{showCopyButton ? 'Hide copy button' : 'Show copy button'}</Button.Label>
          </Button>
        </View>
        <Markdown
          showLineNumbers={showLineNumbers}
          wrapCodeLines={wrapCodeLines}
          showCopyButton={showCopyButton}
          renderCodeBlock={renderHighlightedCodeBlock}>
          {codeOptionsSource}
        </Markdown>
      </PreviewSection>
      <PreviewSection title="Intentional slot customization" code={slotsCode}>
        <Button variant="secondary" onPress={() => setCustom(!custom)}>
          <Button.Label>Toggle slots</Button.Label>
        </Button>
        <Markdown
          classNames={
            custom
              ? {
                  heading: 'text-accent',
                  quote: 'bg-accent-soft border-accent',
                  inlineCode: 'bg-accent-soft',
                }
              : undefined
          }>
          {'# Make it yours\n\n> A local quote treatment.\n\nUse `theme tokens`.'}
        </Markdown>
      </PreviewSection>
      <PreviewSection title="Streaming and copy service" code={streamingCode}>
        <Button
          variant="secondary"
          onPress={() => setEnd(end >= streamed.length ? 18 : Math.min(streamed.length, end + 8))}>
          <Button.Label>{end >= streamed.length ? 'Restart stream' : 'Append source'}</Button.Label>
        </Button>
        <Markdown
          isStreaming
          onCopyCode={Platform.OS === 'web' ? undefined : ({ source }) => setCopied(source)}
          onCopySuccess={() => {
            if (Platform.OS === 'web') setCopied('Browser clipboard updated');
          }}
          onCopyError={() => setCopied('Clipboard unavailable')}>
          {streamed.slice(0, end)}
        </Markdown>
        <Typography.Paragraph type="body-sm" color="muted">
          {Platform.OS === 'web'
            ? 'Copy uses the browser clipboard when available.'
            : 'Native host callback simulation: onCopyCode replaces the system clipboard and stores the source below.'}
        </Typography.Paragraph>
        {!!copied && <Typography.Paragraph>{copied}</Typography.Paragraph>}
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
    </>
  );
}

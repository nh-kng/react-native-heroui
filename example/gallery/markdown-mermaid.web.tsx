import type {
  MarkdownCodeBlockContext,
  MarkdownCodeBlockPresentation,
  MarkdownProps,
} from '@nh-kng/react-native-heroui';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useUniwind } from 'uniwind';

import { copyCode } from './copy-code';
import { CodeActionButton, CodeBody, CodeCopyButton } from './highlighted-code';

/** Mermaid removes any element that already has the requested id, so every drawing gets a new one. */
let drawings = 0;

const pngScale = 2;
const maxPngSide = 8192;

/** Rasterizes a drawn diagram at its natural size over its container's background. */
async function diagramPng(container: HTMLElement): Promise<Blob> {
  const drawn = container.querySelector('svg');
  if (!drawn) throw new Error('Diagram is not drawn');
  const { width, height } = drawn.viewBox.baseVal;
  if (!width || !height) throw new Error('Diagram has no size');

  const svg = drawn.cloneNode(true) as SVGSVGElement;
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.style.maxWidth = 'none';
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await image.decode();

  const scale = Math.min(pngScale, maxPngSide / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const drawing = canvas.getContext('2d');
  if (!drawing) throw new Error('Canvas unavailable');
  drawing.fillStyle = getComputedStyle(container).backgroundColor;
  drawing.fillRect(0, 0, canvas.width, canvas.height);
  drawing.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('PNG export failed'))),
      'image/png'
    );
  });
}

/** Copies the diagram as a PNG; the pending blob keeps the write inside the click, as Safari requires. */
async function copyDiagram(container: HTMLElement | null): Promise<void> {
  if (!container) throw new Error('Diagram is not drawn');
  if (!navigator.clipboard || typeof ClipboardItem === 'undefined')
    throw new Error('Clipboard unavailable');
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': diagramPng(container) })]);
}

/**
 * Draws one diagram with a switch to its code. The code stays visible while the engine loads and when
 * the syntax is invalid.
 */
function MermaidDiagram({
  context,
  presentation,
}: {
  context: MarkdownCodeBlockContext;
  presentation: MarkdownCodeBlockPresentation;
}) {
  const { source } = context;
  const theme = useUniwind().theme === 'dark' ? 'dark' : 'default';
  const [diagram, setDiagram] = useState<{ source: string; svg: string }>();
  const [showCode, setShowCode] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    async function draw() {
      const { default: mermaid } = await import('mermaid');
      if (cancelled) return;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        // HTML labels use foreignObject, which makes some browsers refuse to export the canvas.
        htmlLabels: false,
        theme,
      });
      const { svg } = await mermaid.render(`mermaid-diagram-${++drawings}`, source);
      if (!cancelled) setDiagram({ source, svg });
    }
    draw().catch((error: unknown) => {
      if (cancelled) return;
      setDiagram(undefined);
      console.warn('Mermaid diagram could not be rendered', error);
    });
    return () => {
      cancelled = true;
    };
  }, [source, theme]);

  const svg = diagram?.source === source ? diagram.svg : undefined;
  const showDiagram = svg !== undefined && !showCode;
  return (
    <View className={`markdown__code-block ${presentation.className}`}>
      {showDiagram ? (
        <div
          ref={container}
          style={{
            display: 'grid',
            justifyItems: 'center',
            overflowX: 'auto',
            padding: '48px 12px 12px',
            backgroundColor: presentation.theme.surface,
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <CodeBody
          source={source.replace(/\n$/, '')}
          presentation={presentation}
          paddingRight={svg === undefined ? undefined : 88}
        />
      )}
      <View className="markdown__code-copy" style={{ flexDirection: 'row', gap: 4 }}>
        {svg !== undefined && (
          <CodeActionButton
            icon={showDiagram ? 'code' : 'nodes-down'}
            label={showDiagram ? 'Show code' : 'Show diagram'}
            onPress={() => setShowCode(showDiagram)}
          />
        )}
        {presentation.showCopyButton && (
          <CodeCopyButton
            key={showDiagram ? 'diagram' : 'code'}
            subject={showDiagram ? 'Diagram image' : 'Code'}
            onCopy={() => (showDiagram ? copyDiagram(container.current) : copyCode(source))}
          />
        )}
      </View>
    </View>
  );
}

/** `renderMermaid` hook for gallery Markdown: draws diagrams with Mermaid, loaded on first use. */
export const renderMermaidDiagram: NonNullable<MarkdownProps['renderMermaid']> = (
  context,
  presentation
) => <MermaidDiagram context={context} presentation={presentation} />;

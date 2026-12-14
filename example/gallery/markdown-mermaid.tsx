import type { MarkdownProps } from '@nh-kng/react-native-heroui';

/** `renderMermaid` hook for gallery Markdown: native has no diagram engine, so the fenced source is shown. */
export const renderMermaidDiagram: NonNullable<MarkdownProps['renderMermaid']> = () => undefined;

import { twMerge } from 'tailwind-merge';

import type {
  MarkdownClassNames,
  MarkdownProps,
  MarkdownSlot,
  MarkdownTheme,
} from './markdown.types.js';

export function markdownClass(
  slot: MarkdownSlot,
  classes?: MarkdownClassNames,
  className?: string
): string {
  const name = slot.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  return twMerge(`markdown__${name}`, classes?.[slot], className);
}

export const markdownWebTheme: MarkdownTheme = {
  foreground: 'var(--color-foreground)',
  muted: 'var(--color-muted)',
  surface: 'var(--color-surface)',
  border: 'var(--color-border)',
  accent: 'var(--color-accent)',
  link: 'var(--color-link)',
};

export interface MarkdownCodeLayout {
  showLineNumbers: boolean;
  wrapCodeLines: boolean;
  showCopyButton: boolean;
}

export function markdownCodeLayout(
  options: Pick<MarkdownProps, 'showLineNumbers' | 'wrapCodeLines' | 'showCopyButton'>
): MarkdownCodeLayout {
  return {
    showLineNumbers: options.showLineNumbers ?? true,
    wrapCodeLines: options.wrapCodeLines ?? false,
    showCopyButton: options.showCopyButton ?? true,
  };
}

export function markdownCodeLines(source: string): string[] {
  return source.split('\n');
}

export function markdownCodeTextClass(
  layout: Pick<MarkdownCodeLayout, 'showLineNumbers' | 'wrapCodeLines'>,
  classes?: MarkdownClassNames
): string {
  return [
    markdownClass('codeText', classes),
    layout.showLineNumbers ? 'markdown__code-text--numbered' : '',
    layout.wrapCodeLines ? 'markdown__code-text--wrap' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Text form of the footnote back arrow, which renderers draw as `footnoteBackIcon`. The variation
 * selector asks for a text glyph rather than an emoji.
 */
export const footnoteBackArrow = '\u21A9\uFE0E';
export const footnoteBackIcon = 'arrow-uturn-ccw-left';

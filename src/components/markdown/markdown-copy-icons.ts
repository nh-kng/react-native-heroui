/* Lucide SVG geometry. See docs/upstream/licenses/lucide.txt. */
import type { MarkdownCopyStatus } from './use-markdown-copy.js';

const copy = [
  'M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z',
  'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
] as const;

export const markdownCopyIcons: Record<MarkdownCopyStatus, readonly string[]> = {
  idle: copy,
  copying: copy,
  copied: ['M20 6 9 17l-5-5'],
  failed: ['M18 6 6 18', 'm6 6 12 12'],
};

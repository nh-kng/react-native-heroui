import type { Root } from 'hast';
import { raw } from 'hast-util-raw';
import { visit } from 'unist-util-visit';
import type { VFile } from 'vfile';

import { htmlTagNames } from './sanitize.js';

/** Keeps tags the sanitizer would drop, such as `<T>` in prose, visible as text. */
export function rehypeLiteralTags() {
  return (tree: Root): void => {
    visit(tree, 'raw', (node, index, parent) => {
      const tag = /^\s*<\/?([a-z][\w-]*)/i.exec(node.value)?.[1].toLowerCase();
      if (!tag || htmlTagNames.includes(tag) || !parent || index === undefined) return;
      parent.children[index] = { type: 'text', value: node.value };
    });
  };
}

export default function rehypeRaw() {
  return (tree: Root, file: VFile): Root => {
    const result = raw(tree, { file });
    if (result.type !== 'root') throw new Error('Expected Markdown root');
    return result;
  };
}

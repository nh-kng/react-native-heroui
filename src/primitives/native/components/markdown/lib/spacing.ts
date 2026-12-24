import type { ASTNode } from '../markdown.types.js';

function isList(node: ASTNode | undefined): boolean {
  return node?.type === 'bullet_list' || node?.type === 'ordered_list';
}

function isLooseList(node: ASTNode): boolean {
  return isList(node) && node.children.some((item) =>
    item.children.some((child) => child.type === 'paragraph')
  );
}

function margins(node: ASTNode | undefined, nested: boolean): [number, number] {
  if (!node) return [0, 0];
  if (/^heading[1-6]$/.test(node.type)) return [5, 2];
  if (node.type === 'paragraph') return [0, 3];
  if (node.type === 'blockquote' || node.type === 'table') return [6, 6];
  if (isList(node)) {
    const spacing = nested ? 0 : isLooseList(node) ? 3 : 2;
    return [spacing, spacing];
  }
  return [0, 0];
}

export function nativeMarkdownSpacing(
  nodes: ASTNode[],
  index: number,
  parents: ASTNode[]
): string {
  const node = nodes[index];
  const nested = parents.some(isList);
  const [top, bottom] = margins(node, nested);
  const previousBottom = margins(nodes[index - 1], nested)[1];
  const nextTop = margins(nodes[index + 1], nested)[0];
  const classes: string[] = [];
  if (isList(node)) {
    classes.push('markdown__list--native');
    if (isLooseList(node)) classes.push('markdown__list--loose');
    if (nested) classes.push('markdown__list--nested');
  }
  if (node.type === 'list_item') classes.push('markdown__list-item--native');
  if (top > 0 && previousBottom >= top) classes.push('markdown__block--trim-top');
  if (bottom > 0 && nextTop > bottom) classes.push('markdown__block--trim-bottom');
  if (parents[0]?.type === 'blockquote' && index === 0) classes.push('markdown__block--trim-top');
  if (
    ['blockquote', 'callout', 'details'].includes(parents[0]?.type) &&
    index === nodes.length - 1
  )
    classes.push('markdown__block--trim-bottom');
  if (
    parents[0]?.type === 'list_item' &&
    bottom > 0 &&
    (index === nodes.length - 1 || (node.type === 'paragraph' && isList(nodes[index + 1])))
  )
    classes.push('markdown__block--trim-bottom');
  return classes.join(' ');
}

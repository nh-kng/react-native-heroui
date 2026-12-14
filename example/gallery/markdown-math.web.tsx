import type { MarkdownProps } from '@nh-kng/react-native-heroui';
import katex from 'katex';

const functionApplication = '⁡';

/**
 * Adds layout that browsers leave out of KaTeX's MathML: the thin space after operator names such
 * as sin and lim, and the column alignment of cases and aligned environments.
 */
function completeMathLayout(html: string): string {
  const { body } = new DOMParser().parseFromString(html, 'text/html');
  for (const operator of Array.from(body.querySelectorAll('mo'))) {
    if (operator.textContent !== functionApplication) continue;
    const limits = operator.closest('munder, mover, munderover, msub, msup, msubsup');
    const base = limits?.firstElementChild;
    const target = limits && base?.contains(operator) ? limits : operator;
    const next = target.nextElementSibling;
    if (!next || (next.tagName === 'mo' && /^[([{|,;)\]}]$/.test(next.textContent ?? ''))) continue;
    const space = document.createElementNS('http://www.w3.org/1998/Math/MathML', 'mspace');
    space.setAttribute('width', '0.1667em');
    target.after(space);
  }
  for (const table of Array.from(body.querySelectorAll('mtable[columnalign]'))) {
    const alignments = table.getAttribute('columnalign')?.split(' ') ?? [];
    for (const row of Array.from(table.children))
      Array.from(row.children).forEach((cell, index) => {
        const alignment = alignments[index];
        if (alignment) cell.setAttribute('style', `text-align: ${alignment}`);
      });
  }
  return body.innerHTML;
}

/**
 * `renderMath` hook for gallery Markdown: typesets TeX with KaTeX. MathML output is laid out by the
 * browser with an installed math font, so it needs neither KaTeX's stylesheet nor its fonts.
 */
export const renderTypesetMath: NonNullable<MarkdownProps['renderMath']> = (
  { source, mode },
  { className }
) => {
  const displayMode = mode === 'display';
  const __html = completeMathLayout(
    katex.renderToString(source, { displayMode, output: 'mathml', throwOnError: false })
  );
  return displayMode ? (
    <div className={className} style={{ overflowX: 'auto' }} dangerouslySetInnerHTML={{ __html }} />
  ) : (
    <span className={className} dangerouslySetInnerHTML={{ __html }} />
  );
};

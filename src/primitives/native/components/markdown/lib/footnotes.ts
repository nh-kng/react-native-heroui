import type { MarkdownIt } from 'markdown-it';

import { footnoteBackArrow } from '../../../../../components/markdown/markdown-presentation.js';
import type { ParserToken } from '../markdown.types.js';

type CoreState = Parameters<Parameters<MarkdownIt['core']['ruler']['push']>[1]>[0];

interface Reference {
  key: string;
  occurrence: number;
}

interface Footnotes {
  defined: Set<string>;
  /** Footnote numbers, in the order the footnotes are first referenced. */
  numbers: Map<string, number>;
  /** How many times each footnote is referenced. */
  counts: Map<string, number>;
}

const labelPattern = /^\[\^((?:\\[\s\S]|[^\s\\[\]])+)\]/;

/** Link targets match the ones the web sanitizer produces, so hosts can handle both alike. */
function target(kind: 'fn' | 'fnref', key: string, occurrence = 1): string {
  const suffix = occurrence > 1 ? `-${occurrence}` : '';
  return `#user-content-user-content-${kind}-${encodeURIComponent(key.toLowerCase())}${suffix}`;
}

function linkTokens(
  state: CoreState,
  href: string,
  label: string,
  content: ParserToken[]
): ParserToken[] {
  const open = new state.Token('link_open', 'a', 1);
  open.attrs = [
    ['href', href],
    ['aria-label', label],
  ];
  return [open, ...content, new state.Token('link_close', 'a', -1)];
}

function textToken(state: CoreState, content: string): ParserToken {
  const token = new state.Token('text', '', 0);
  token.content = content;
  return token;
}

function superscript(state: CoreState, content: ParserToken[]): ParserToken[] {
  return [
    new state.Token('sup_open', 'sup', 1),
    ...content,
    new state.Token('sup_close', 'sup', -1),
  ];
}

function blockToken(state: CoreState, type: string, tag: string, nesting: 1 | 0 | -1) {
  const token = new state.Token(type, tag, nesting);
  token.block = true;
  return token;
}

function inlineToken(state: CoreState, children: ParserToken[]): ParserToken {
  const token = blockToken(state, 'inline', '', 0);
  token.children = children;
  return token;
}

/** Moves definitions out of the document. The first definition of a label wins. */
function extractDefinitions(tokens: ParserToken[]) {
  const definitions = new Map<string, { opening: ParserToken; content: ParserToken[] }>();
  const body: ParserToken[] = [];
  const stack = [body];
  for (const token of tokens) {
    if (token.type === 'footnote_definition_open') {
      const content: ParserToken[] = [];
      if (!definitions.has(token.info)) definitions.set(token.info, { opening: token, content });
      stack.push(content);
    } else if (token.type === 'footnote_definition_close') {
      stack.pop();
    } else {
      stack.at(-1)?.push(token);
    }
  }
  return { body, definitions };
}

function expandReferences(state: CoreState, tokens: ParserToken[], notes: Footnotes) {
  for (const token of tokens) {
    if (token.type !== 'inline' || !token.children) continue;
    token.children = token.children.flatMap((child) => {
      if (child.type !== 'footnote_reference') return [child];
      const key = child.info;
      const number = notes.numbers.get(key) ?? notes.numbers.size + 1;
      notes.numbers.set(key, number);
      notes.counts.set(key, (notes.counts.get(key) ?? 0) + 1);
      return superscript(
        state,
        linkTokens(state, target('fn', key), `Footnote ${number}`, [
          textToken(state, String(number)),
        ])
      );
    });
  }
}

function backReferences(state: CoreState, number: number, { key, occurrence }: Reference) {
  const suffix = occurrence > 1 ? `-${occurrence}` : '';
  const arrow = new state.Token('footnote_back', '', 0);
  arrow.content = footnoteBackArrow;
  const content = [arrow];
  if (occurrence > 1) content.push(...superscript(state, [textToken(state, String(occurrence))]));
  return [
    textToken(state, ' '),
    ...linkTokens(
      state,
      target('fnref', key, occurrence),
      `Back to reference ${number}${suffix}`,
      content
    ),
  ];
}

function footnoteList(
  state: CoreState,
  definitions: ReturnType<typeof extractDefinitions>['definitions'],
  notes: Footnotes
): ParserToken[] {
  const list: ParserToken[] = [];
  for (const [key, number] of notes.numbers) {
    const definition = definitions.get(key);
    if (!definition) continue;
    const { opening, content } = definition;
    const item = blockToken(state, 'list_item_open', 'li', 1);
    item.map = opening.map;
    item.markup = '.';
    const links = Array.from({ length: notes.counts.get(key) ?? 0 }, (_, index) =>
      backReferences(state, number, { key, occurrence: index + 1 })
    ).flat();
    const last = content.at(-1);
    const inline = content.at(-2);
    if (
      last?.type === 'paragraph_close' &&
      inline?.type === 'inline' &&
      last.level === opening.level + 1
    ) {
      inline.children = [...(inline.children ?? []), ...links];
    } else {
      content.push(
        blockToken(state, 'paragraph_open', 'p', 1),
        inlineToken(state, links.slice(1)),
        blockToken(state, 'paragraph_close', 'p', -1)
      );
    }
    list.push(item, ...content, blockToken(state, 'list_item_close', 'li', -1));
  }
  if (!list.length) return [];
  return [
    blockToken(state, 'heading_open', 'h2', 1),
    inlineToken(state, [textToken(state, 'Footnotes')]),
    blockToken(state, 'heading_close', 'h2', -1),
    blockToken(state, 'ordered_list_open', 'ol', 1),
    ...list,
    blockToken(state, 'ordered_list_close', 'ol', -1),
  ];
}

/** GFM footnotes as superscript links and a closing numbered list, built from ordinary tokens. */
export function footnotePlugin(parser: MarkdownIt) {
  const documents = new WeakMap<object, Footnotes>();
  function footnotesOf(env: object): Footnotes {
    const existing = documents.get(env);
    if (existing) return existing;
    const created = { defined: new Set<string>(), numbers: new Map(), counts: new Map() };
    documents.set(env, created);
    return created;
  }

  parser.block.ruler.before(
    'reference',
    'footnote_definition',
    (state, startLine, endLine, silent) => {
      if (state.sCount[startLine] - state.blkIndent >= 4) return false;
      const start = state.bMarks[startLine] + state.tShift[startLine];
      const max = state.eMarks[startLine];
      const match = labelPattern.exec(state.src.slice(start, max));
      if (!match || state.src[start + match[0].length] !== ':') return false;
      if (silent) return true;

      const key = parser.utils.normalizeReference(match[1]);
      footnotesOf(state.env).defined.add(key);
      const opening = state.push('footnote_definition_open', '', 1);
      opening.block = true;
      opening.info = key;

      const previous = {
        bMark: state.bMarks[startLine],
        tShift: state.tShift[startLine],
        sCount: state.sCount[startLine],
        parentType: state.parentType,
      };
      const contentStart = start + match[0].length + 1;
      const initial = state.sCount[startLine] + match[0].length + 1;
      let position = contentStart;
      let offset = initial;
      for (; position < max; position++) {
        if (state.src[position] === '\t') offset += 4 - (offset % 4);
        else if (state.src[position] === ' ') offset++;
        else break;
      }
      state.blkIndent += 4;
      state.parentType = 'footnote';
      state.bMarks[startLine] = contentStart;
      state.tShift[startLine] = position - contentStart;
      // Spaces after the colon only separate it from the content, so they never start a code block.
      state.sCount[startLine] = state.blkIndent;
      parser.block.tokenize(state, startLine, endLine);
      state.bMarks[startLine] = previous.bMark;
      state.tShift[startLine] = previous.tShift;
      state.sCount[startLine] = previous.sCount;
      state.parentType = previous.parentType;
      state.blkIndent -= 4;

      opening.map = [startLine, state.line];
      state.push('footnote_definition_close', '', -1).block = true;
      return true;
    },
    { alt: ['paragraph', 'reference'] }
  );

  parser.inline.ruler.before('link', 'footnote_reference', (state, silent) => {
    if (state.src[state.pos] !== '[' || state.src[state.pos + 1] !== '^') return false;
    const match = labelPattern.exec(state.src.slice(state.pos, state.posMax));
    if (!match) return false;
    const key = parser.utils.normalizeReference(match[1]);
    if (!footnotesOf(state.env).defined.has(key)) return false;
    if (!silent) state.push('footnote_reference', '', 0).info = key;
    state.pos += match[0].length;
    return true;
  });

  parser.core.ruler.after('markdown_tasks', 'footnotes', (state) => {
    const notes = footnotesOf(state.env);
    if (state.inlineMode) {
      expandReferences(state, state.tokens, notes);
      return;
    }
    const { body, definitions } = extractDefinitions(state.tokens);
    expandReferences(state, body, notes);
    // The map grows while it is read when a footnote references another one.
    for (const key of notes.numbers.keys())
      expandReferences(state, definitions.get(key)?.content ?? [], notes);
    state.tokens = [...body, ...footnoteList(state, definitions, notes)];
  });
}

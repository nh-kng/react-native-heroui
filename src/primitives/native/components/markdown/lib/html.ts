import type { MarkdownToken } from '../markdown.types.js';
import renderInlineAsText from './util/renderInlineAsText.js';
import Token from './util/Token.js';

type Decode = (text: string) => string;

/** Inline tags and the token type each becomes; `span` renders its children unchanged. */
const inlineTags: Record<string, string> = {
  a: 'link', abbr: 'span', b: 'strong', cite: 'em', code: 'code_inline', del: 's', em: 'em',
  i: 'em', ins: 'u', kbd: 'kbd', mark: 'mark', q: 'span', s: 's', samp: 'code_inline',
  small: 'small', span: 'span', strike: 's', strong: 'strong', sub: 'sub', sup: 'sup',
  tt: 'code_inline', u: 'u', var: 'em',
};
/** Block tags and the token type each becomes; an empty type only separates its content. */
const blockTags: Record<string, string> = {
  blockquote: 'blockquote', dd: '', details: 'details', div: '', dl: '', dt: '', figcaption: '',
  figure: '', h1: 'heading', h2: 'heading', h3: 'heading', h4: 'heading', h5: 'heading',
  h6: 'heading', li: 'list_item', ol: 'ordered_list', p: 'paragraph', section: '',
  summary: 'summary', table: 'table', tbody: 'tbody', td: 'td', tfoot: 'tbody', th: 'th',
  thead: 'thead', tr: 'tr', ul: 'bullet_list',
};
const emptyTags = new Set(['br', 'hr', 'img']);
/** Parents that must enclose a tag directly; a tag without one only contributes its content. */
const requiredParents: Record<string, string[]> = {
  li: ['ul', 'ol'], summary: ['details'], tbody: ['table'], td: ['tr'], tfoot: ['table'],
  th: ['tr'], thead: ['table'], tr: ['table', 'thead', 'tbody', 'tfoot'],
};
/** Open tags that HTML closes when the key tag starts. */
const impliedEnds: Record<string, string[]> = {
  li: ['li'], tbody: ['tr', 'thead', 'tbody'], td: ['td', 'th'], tfoot: ['tr', 'thead', 'tbody'],
  th: ['td', 'th'], tr: ['tr', 'td', 'th'],
};
/** Containers that hold only other tags, so loose text inside them is dropped. */
const structuralTags = new Set(['ol', 'table', 'tbody', 'tfoot', 'thead', 'tr', 'ul']);
/** Containers whose text is not wrapped in its own paragraph. */
const textTags = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'p', 'summary', 'td', 'th']);

const tagPattern =
  /^<(\/?)([a-z][\w-]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>$/i;
const blockPattern =
  /<!--[\s\S]*?(?:-->|$)|<(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)|<pre\b[^>]*>[\s\S]*?(?:<\/pre\s*>|$)|<\/?[a-z][^<>]*>/gi;

/** Entry on the stack of open containers; Markdown's own containers have an empty name. */
interface OpenEntry {
  name: string;
  type: string;
}

function lastOpen(open: readonly OpenEntry[], names: readonly string[]): number {
  let index = open.length - 1;
  while (index >= 0 && !names.includes(open[index].name)) index--;
  return index;
}

interface Tag {
  name: string;
  closing: boolean;
  attributes: Map<string, string>;
}

function parseTag(source: string, decode: Decode): Tag | undefined {
  const match = tagPattern.exec(source.trim());
  if (!match) return undefined;
  const attributes = new Map<string, string>();
  for (const [, name, quoted, single, bare] of match[3].matchAll(
    /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
  ))
    attributes.set(name.toLowerCase(), decode(quoted ?? single ?? bare ?? ''));
  return { name: match[2].toLowerCase(), closing: match[1] === '/', attributes };
}

function isKnownTag(name: string): boolean {
  return Object.hasOwn(inlineTags, name) || Object.hasOwn(blockTags, name) || emptyTags.has(name);
}

function textToken(content: string): MarkdownToken {
  const token = new Token('text');
  token.content = content;
  return token;
}

function imageToken({ attributes }: Tag): MarkdownToken {
  const token: MarkdownToken = new Token('image', 0, [textToken(attributes.get('alt') ?? '')]);
  token.attrs = [['src', attributes.get('src') ?? '']];
  return token;
}

/** Turns inline HTML into balanced tokens. Unknown tags stay readable as text. */
function expandInline(tokens: MarkdownToken[], decode: Decode): MarkdownToken[] {
  const result: MarkdownToken[] = [];
  const open: OpenEntry[] = [];
  const close = (depth: number) => {
    while (open.length > depth) {
      const entry = open.pop();
      if (entry) result.push(new Token(`${entry.type}_close`, -1));
    }
  };
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index];
    if (token.type !== 'html_inline') {
      if (token.nesting === -1) {
        close(lastOpen(open, ['']) + 1);
        open.pop();
      }
      result.push(token);
      if (token.nesting === 1) open.push({ name: '', type: token.type.replace(/_open$/, '') });
      continue;
    }
    if (token.content.startsWith('<!--')) continue;
    const tag = parseTag(token.content, decode);
    if (!tag || !isKnownTag(tag.name)) {
      result.push(textToken(token.content));
      continue;
    }
    if (tag.name === 'br') {
      result.push(new Token('softbreak'));
      continue;
    }
    if (tag.name === 'img') {
      result.push(imageToken(tag));
      continue;
    }
    const type = inlineTags[tag.name];
    if (!type) continue;
    if (tag.closing) {
      const depth = lastOpen(open, [tag.name]);
      if (depth > lastOpen(open, [''])) close(depth);
      continue;
    }
    if (type === 'code_inline') {
      let end = index + 1;
      while (
        end < tokens.length &&
        !(tokens[end].type === 'html_inline' &&
          new RegExp(`^</${tag.name}\\s*>$`, 'i').test(tokens[end].content))
      )
        end++;
      const code = new Token('code_inline');
      code.content = tokens
        .slice(index + 1, end)
        .map((child) => (child.type === 'code_inline' ? child.content : renderInlineAsText([child])))
        .join('');
      if (code.content) result.push(code);
      index = end;
      continue;
    }
    if (type === 'link' && open.some((entry) => entry.type === 'link')) continue;
    const opening: MarkdownToken = new Token(`${type}_open`, 1);
    if (type === 'link') opening.attrs = [['href', tag.attributes.get('href') ?? '']];
    result.push(opening);
    open.push({ name: tag.name, type });
  }
  close(0);
  return result;
}

function preformattedToken(source: string, decode: Decode): MarkdownToken {
  const token = new Token('fence', 0, null, true);
  token.content = decode(
    source
      .replace(/^<pre\b[^>]*>\n?|<\/pre\s*>$/gi, '')
      .replace(/<\/?[a-z][^<>]*>/gi, '')
  );
  return token;
}

/**
 * Replaces markdown-it's raw HTML tokens with the tokens Markdown itself would produce. Only listed tags and
 * attributes survive, tags left open are closed with their container, and unknown tags stay literal.
 */
export function expandHtmlTokens(tokens: MarkdownToken[], decode: Decode): MarkdownToken[] {
  const result: MarkdownToken[] = [];
  const open: OpenEntry[] = [];
  let run: MarkdownToken[] = [];
  let map: MarkdownToken['map'] = null;

  function emit(type: string, nesting: number, tag = '') {
    const token = new Token(type, nesting, null, true);
    token.tag = tag;
    const positioned: MarkdownToken = token;
    positioned.map = map;
    result.push(positioned);
    return positioned;
  }
  function flush() {
    const first = run[0];
    const last = run.at(-1);
    if (first?.type === 'text') first.content = first.content.trimStart();
    if (last?.type === 'text') last.content = last.content.trimEnd();
    const children = expandInline(run, decode);
    run = [];
    const parent = open.at(-1)?.name ?? '';
    const hasContent = children.some(
      ({ type, content }) => type === 'image' || content.trim() !== ''
    );
    if (!hasContent || structuralTags.has(parent)) return;
    const wrap = !textTags.has(parent);
    if (wrap) emit('paragraph_open', 1, 'p');
    result.push(new Token('inline', 0, children, true));
    if (wrap) emit('paragraph_close', -1, 'p');
  }
  function close(depth: number) {
    flush();
    while (open.length > depth) {
      const entry = open.pop();
      if (entry?.type) emit(`${entry.type}_close`, -1, entry.name);
    }
  }
  /** Tags opened inside a Markdown container cannot be closed from outside it. */
  const boundary = () => lastOpen(open, ['']);

  function handleTag(tag: Tag) {
    flush();
    if (tag.name === 'hr') {
      emit('hr', 0, 'hr');
      return;
    }
    if (tag.closing) {
      const depth = lastOpen(open, [tag.name]);
      if (depth > boundary()) close(depth);
      return;
    }
    if (open.at(-1)?.name === 'p') close(open.length - 1);
    const ends = impliedEnds[tag.name];
    if (ends) {
      const scope = tag.name === 'li' ? ['ul', 'ol'] : ['table'];
      const limit = Math.max(boundary(), lastOpen(open, scope));
      const depth = open.findIndex(({ name }, index) => index > limit && ends.includes(name));
      if (depth >= 0) close(depth);
    }
    const parents = requiredParents[tag.name];
    const type =
      parents && !parents.includes(open.at(-1)?.name ?? '') ? '' : blockTags[tag.name];
    if (type) {
      const token = emit(`${type}_open`, 1, tag.name);
      if (type === 'ordered_list') {
        const start = tag.attributes.get('start') ?? '';
        if (/^\d+$/.test(start)) token.attrs = [['start', start]];
      }
      if (type === 'details' && tag.attributes.has('open')) token.attrs = [['open', 'true']];
      if (type === 'td' || type === 'th') {
        const align = /^(?:center|right)$/i.exec(tag.attributes.get('align') ?? '');
        if (align) token.attrs = [['style', `text-align:${align[0].toLowerCase()}`]];
      }
      if (type === 'list_item' && open.at(-1)?.name === 'ol') token.markup = '.';
    }
    open.push({ name: tag.name, type });
  }

  function expandBlock(source: string) {
    const first = /^\s*<\/?([a-z][\w-]*)/i.exec(source)?.[1].toLowerCase();
    if (first && first !== 'pre' && !isKnownTag(first)) {
      run.push(textToken(source.trim()));
      flush();
      return;
    }
    let position = 0;
    const text = (value: string) => {
      if (value) run.push(textToken(decode(value.replace(/\s+/g, ' '))));
    };
    for (const match of source.matchAll(blockPattern)) {
      text(source.slice(position, match.index));
      position = match.index + match[0].length;
      if (match[0].startsWith('<!--') || match[1]) continue;
      if (/^<pre\b/i.test(match[0])) {
        flush();
        const token = preformattedToken(match[0], decode);
        token.map = map;
        result.push(token);
        continue;
      }
      const tag = parseTag(match[0], decode);
      if (!tag) text(match[0]);
      else if (Object.hasOwn(blockTags, tag.name) || tag.name === 'hr') handleTag(tag);
      else if (isKnownTag(tag.name)) {
        const token = new Token('html_inline');
        token.content = match[0];
        run.push(token);
      }
    }
    text(source.slice(position));
    flush();
  }

  for (const token of tokens) {
    if (token.type === 'html_block') {
      map = token.map;
      expandBlock(token.content);
      continue;
    }
    if (token.type === 'inline') {
      result.push(
        token.children?.some(({ type }) => type === 'html_inline')
          ? Object.assign(new Token('inline', 0, expandInline(token.children, decode), true), {
              map: token.map,
            })
          : token
      );
      continue;
    }
    if (token.nesting === -1) {
      close(boundary() + 1);
      open.pop();
    }
    result.push(token);
    if (token.nesting === 1) open.push({ name: '', type: '' });
  }
  close(0);
  return result;
}

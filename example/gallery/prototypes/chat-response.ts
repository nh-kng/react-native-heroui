export interface DetailsBlock {
  /** Empty until the closing `summary` tag has arrived. */
  summary: string;
  /** Set by the `open` attribute. */
  isOpen: boolean;
  /** False while the closing `details` tag is missing. */
  isComplete: boolean;
}

export interface ToolBlock extends DetailsBlock {
  type: 'tool';
  /** The Markdown blocks inside the tool call, one per step. */
  steps: readonly string[];
}

export type ThinkingPart = { type: 'text'; text: string } | ToolBlock;

export interface ThinkingBlock extends DetailsBlock {
  parts: readonly ThinkingPart[];
}

export interface ChatResponse {
  thinking?: ThinkingBlock;
  /** Markdown shown as the answer. */
  text: string;
}

const tags = ['<details', '</details>', '<summary>', '</summary>'];

/** Removes a tag that was cut off at the end of a partial response. */
export function trimPartialTag(source: string): string {
  const start = source.lastIndexOf('<');
  if (start < 0) return source;
  const tail = source.slice(start);
  const isPartial =
    tags.some((tag) => tag !== tail && tag.startsWith(tail)) || /^<details(?:\s[^>]*)?$/.test(tail);
  return isPartial ? source.slice(0, start) : source;
}

function hasOpenAttribute(attributes = ''): boolean {
  return /\sopen(?=[\s=]|$)/.test(attributes);
}

function splitSummary(source: string): { summary: string; content: string } {
  const match = /^\s*<summary>([\s\S]*?)(<\/summary>|$)/.exec(source);
  if (!match) return { summary: '', content: source };
  return {
    summary: match[2] ? match[1].trim() : '',
    content: source.slice(match[0].length),
  };
}

function parseTool(source: string, isOpen: boolean, isComplete: boolean): ToolBlock {
  const { summary, content } = splitSummary(source);
  const steps = content
    .split(/\n\s*\n/)
    .map((step) => step.trim())
    .filter(Boolean);
  return { type: 'tool', summary, isOpen, isComplete, steps };
}

/**
 * Splits a stored reply into its thinking and answer. A reply is one Markdown string using the
 * standard `details` and `summary` tags, with blank lines around the Markdown inside them. A
 * `details` block that starts the reply is the thinking, blocks nested in it are tool calls, and
 * everything after it is the answer. Blocks may still be open while the reply streams:
 *
 * <details>
 * <summary>Worked for 12s</summary>
 *
 * Thinking paragraph
 *
 * <details>
 * <summary>Search finished</summary>
 *
 * Step
 *
 * </details>
 *
 * </details>
 *
 * Answer
 */
export function parseChatResponse(source: string): ChatResponse {
  const opening = /^\s*<details(\s[^>]*)?>/.exec(source);
  if (!opening) return { text: source.trim() };

  const { summary, content } = splitSummary(source.slice(opening[0].length));
  const parts: ThinkingPart[] = [];
  const addText = (value: string) => {
    const text = value.trim();
    if (text) parts.push({ type: 'text', text });
  };
  // Tags count only at the start of a line, as in Markdown, and never inside a code fence.
  const tokens =
    /^[ \t]{0,3}(?:(```|~~~)[\s\S]*?(?:\n[ \t]{0,3}\1|$(?![\s\S]))|<details(\s[^>]*)?>|(<\/details>))/gm;
  let depth = 0;
  let start = 0;
  let isToolOpen = false;
  let answer: string | undefined;
  for (const match of content.matchAll(tokens)) {
    const [token, fence, attributes, closing] = match;
    const end = match.index + token.length;
    if (fence) continue;
    if (!closing) {
      if (depth === 0) {
        addText(content.slice(start, match.index));
        start = end;
        isToolOpen = hasOpenAttribute(attributes);
      }
      depth += 1;
    } else if (depth === 0) {
      addText(content.slice(start, match.index));
      answer = content.slice(end);
      break;
    } else {
      depth -= 1;
      if (depth === 0) {
        parts.push(parseTool(content.slice(start, match.index), isToolOpen, true));
        start = end;
      }
    }
  }
  if (answer === undefined) {
    if (depth > 0) parts.push(parseTool(content.slice(start), isToolOpen, false));
    else addText(content.slice(start));
  }
  return {
    thinking: {
      summary,
      isOpen: hasOpenAttribute(opening[1]),
      isComplete: answer !== undefined,
      parts,
    },
    text: answer?.trim() ?? '',
  };
}

import {
  createHighlighterCoreSync,
  type HighlighterCore,
  type LanguageRegistration,
  type ThemeRegistration,
  type ThemedToken,
} from '@shikijs/core';
import { createJavaScriptRegexEngine } from '@shikijs/engine-javascript';
import css from '@shikijs/langs/css';
import diff from '@shikijs/langs/diff';
import html from '@shikijs/langs/html';
import javascript from '@shikijs/langs/javascript';
import json from '@shikijs/langs/json';
import jsx from '@shikijs/langs/jsx';
import python from '@shikijs/langs/python';
import shellscript from '@shikijs/langs/shellscript';
import sql from '@shikijs/langs/sql';
import tsx from '@shikijs/langs/tsx';
import typescript from '@shikijs/langs/typescript';
import yaml from '@shikijs/langs/yaml';

export type CodeScheme = 'light' | 'dark';
export type CodeTokens = ThemedToken[][];

interface Palette {
  base: string;
  comment: string;
  keyword: string;
  string: string;
  fn: string;
  tag: string;
}

/** Ported from the HeroUI React docs theme: neutral text, with color kept for keywords, strings, functions and tags. Comments and light keywords are adjusted to reach a 4.5:1 contrast on the code panel. */
function createTheme(name: string, type: CodeScheme, c: Palette): ThemeRegistration {
  return {
    name,
    type,
    fg: c.base,
    bg: 'transparent',
    settings: [
      { settings: { foreground: c.base } },
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment } },
      {
        scope: [
          'keyword',
          'storage',
          'storage.type',
          'storage.modifier',
          'keyword.control',
          'keyword.operator.new',
          'keyword.operator.expression',
          'variable.language.this',
        ],
        settings: { foreground: c.keyword },
      },
      {
        scope: [
          'string',
          'string.quoted',
          'string.template',
          'punctuation.definition.string',
          'constant.numeric',
          'constant.language',
          'constant.character',
          'support.constant',
        ],
        settings: { foreground: c.string },
      },
      {
        scope: [
          'entity.name.function',
          'support.function',
          'meta.function-call entity.name.function',
          'entity.other.attribute-name',
          'variable.function',
        ],
        settings: { foreground: c.fn },
      },
      {
        scope: [
          'entity.name.tag',
          'support.class.component',
          'entity.name.type',
          'entity.name.class',
          'support.type',
          'support.class',
        ],
        settings: { foreground: c.tag },
      },
      {
        scope: ['punctuation', 'meta.brace', 'keyword.operator', 'variable', 'meta.jsx.children'],
        settings: { foreground: c.base },
      },
      {
        scope: ['support.type.property-name', 'entity.other.attribute-name.class.css'],
        settings: { foreground: c.fn },
      },
      {
        scope: ['support.constant.property-value', 'keyword.other.unit'],
        settings: { foreground: c.string },
      },
      { scope: ['markup.inserted'], settings: { foreground: c.string } },
      { scope: ['markup.deleted'], settings: { foreground: c.keyword } },
    ],
  };
}

const themes: Record<CodeScheme, ThemeRegistration> = {
  dark: createTheme('gallery-code-dark', 'dark', {
    base: '#A1A1AA',
    comment: '#8A8A94',
    fn: '#C4B5FD',
    keyword: '#F38BA8',
    string: '#7CC4FF',
    tag: '#FAFAFA',
  }),
  light: createTheme('gallery-code-light', 'light', {
    base: '#52525B',
    comment: '#696972',
    fn: '#7C3AED',
    keyword: '#C2255C',
    string: '#0369A1',
    tag: '#18181B',
  }),
};

const grammars: LanguageRegistration[][] = [
  css,
  diff,
  html,
  javascript,
  json,
  jsx,
  python,
  shellscript,
  sql,
  tsx,
  typescript,
  yaml,
];
const languages = new Set(
  grammars.flat().flatMap((grammar) => [grammar.name, ...(grammar.aliases ?? [])])
);

let highlighter: HighlighterCore | null | undefined;

/** Builds the highlighter on first use; `null` means this runtime cannot compile the grammars. */
function getHighlighter(): HighlighterCore | null {
  if (highlighter !== undefined) return highlighter;
  try {
    highlighter = createHighlighterCoreSync({
      engine: createJavaScriptRegexEngine({ forgiving: true }),
      langs: grammars,
      themes: [themes.light, themes.dark],
    });
  } catch {
    highlighter = null;
  }
  return highlighter;
}

export function isHighlightable(language: string | undefined): language is string {
  return language !== undefined && languages.has(language.toLowerCase());
}

/** Returns one token row per source line, or `undefined` so callers can render plain text. */
export function tokenizeCode(
  code: string,
  language: string | undefined,
  scheme: CodeScheme
): CodeTokens | undefined {
  if (!isHighlightable(language)) return undefined;
  const instance = getHighlighter();
  if (!instance) return undefined;
  try {
    return instance.codeToTokensBase(code, {
      lang: language.toLowerCase(),
      theme: themes[scheme].name ?? scheme,
      // The first pass compiles the grammar, which can exceed the default 500 ms per-line limit on native.
      tokenizeTimeLimit: 0,
    });
  } catch {
    return undefined;
  }
}

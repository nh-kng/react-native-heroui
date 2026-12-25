# Markdown

`Markdown` is a source-owned, platform-resolved renderer with package-owned HeroUI typography, spacing, and surfaces. It consumes a Markdown string and follows the normal package theme without an application styling wrapper.

## Usage

```tsx
import { Markdown } from '@nh-kng/react-native-heroui/markdown';

export function Article({ source }: { source: string }) {
  return <Markdown>{source}</Markdown>;
}
```

The root import also exports `Markdown` and its types. Follow the normal [stylesheet setup](../getting-started/quick-start.md); Markdown rules load through the existing shared, native, and web entries. No message model, role palette, toast service, diagram engine, syntax highlighter, clipboard module, or WebView is installed. Native copying uses the optional `expo-clipboard` peer.

## Contract

| Prop | Behavior |
| --- | --- |
| `children: string` | Required source; replace the string as content arrives. |
| `className?: string` | Container class only. |
| `classNames?: MarkdownClassNames` | Typed classes for owned element slots. |
| `allowRawHtml?: boolean` | Defaults to `true`, which renders a sanitized set of HTML tags; `false` shows tags as text. |
| `isStreaming?: boolean` | Defaults to `false`; unfinished fences/display math remain readable without invoking expensive replacement hooks. |
| `onLinkPress?: (url: string) => boolean \| void` | Runs after URL validation; returning `false` cancels default navigation on either platform. |
| `showLineNumbers?: boolean` | Defaults to `true`; shows a line-number gutter in default code blocks. |
| `wrapCodeLines?: boolean` | Defaults to `false`, which scrolls long code lines horizontally; `true` wraps them. |
| `showCopyButton?: boolean` | Defaults to `true`; shows the Copy button in default code blocks. On native it needs the optional `expo-clipboard` peer or `onCopyCode`. |
| `onCopyCode?` | Host clipboard service receiving the code-block context; may return `void` or `Promise<void>`. Overrides the built-in web and native copying. |
| `onCopySuccess?` | Receives the context after the clipboard service completes. |
| `onCopyError?` | Receives `(error: unknown, context)` when copying fails. |
| `renderCodeBlock?`, `renderMath?`, `renderMermaid?` | Synchronous replacement hooks receiving `(context, presentation)`. |
| `webProps?` | Typed `div` attributes/styles. |
| `nativeProps?` | Typed React Native `View` attributes/styles. |

Platform props are ignored on the inactive platform. Children, root class names, refs, renderer maps, parser instances, plugins, and unsanitized HTML replacement are excluded from escape hatches. No component ref or size/tone variants are exposed.

### Customization and precedence

`MarkdownSlot` contains `root`, `heading`, `paragraph`, `inlineCode`, `codeBlock`, `codeText`, `codeLineNumber`, `copyButton`, `link`, `quote`, `quoteBar`, `list`, `listItem`, `listMarker`, `taskMarker`, `table`, `tableRow`, `tableHeader`, `tableCell`, `image`, `separator`, `math`, and `mermaid`. `classNames` is a partial map from these names to strings. Defaults use existing foreground, muted, surface, border, accent, link, radius, and typography tokens. There is no second Markdown palette.

Package slot classes precede explicit slot classes, merged with the package's Tailwind class convention. Root `className` follows `classNames.root`; platform root styles override root styling. Root overrides do not recursively restyle all child slots. Custom renderer output owns its internal presentation; use the supplied presentation class intentionally. Table header and cell slots style cell containers; native text weight is supplied by Typography. Inline slots must preserve text flow.

Lists, blockquotes, tables, and code blocks follow the HeroUI documentation pages. Blockquotes have a 4px bar with rounded ends, styled by the `quoteBar` slot, medium-weight text, and quotation marks, with no background. Code blocks use a borderless soft fill with the `--radius-2xl` radius. Tables have horizontal rules only, with medium headers and regular cells. Callouts keep their semantic background and title color, have no border, and align their body with the title. Links use `--link`, as they do in `Link`. It defaults to the accent color in the light theme and to the lighter `--accent-soft-foreground` in the dark theme. Override the matching `classNames` slot to customize each one.

```tsx
<Markdown
  classNames={{ heading: 'text-accent', quote: 'rounded-lg bg-accent-soft py-2 pe-3', quoteBar: 'bg-accent' }}
  onLinkPress={(url) => !url.startsWith('https://blocked.example/')}
  webProps={{ id: 'article' }}
  nativeProps={{ testID: 'article', style: { padding: 8 } }}
>
  {source}
</Markdown>
```

### Copying

Default fenced and indented code blocks show a line-number gutter and scroll long lines horizontally beside it. They have no header or language caption; `context.language` remains available to `renderCodeBlock`. Set `showLineNumbers={false}` to hide the gutter or `wrapCodeLines` to wrap long lines; with both, each number stays aligned with the first row of its line. Line numbers use the softer `--color-border-tertiary` token, are hidden from assistive technology, are excluded from text selection on web, and are never copied. On web, wrapped lines also break long unbroken tokens; on native, the gutter is sized for monospace digits at the default code size, and wrapped lines with numbers are selectable one line at a time. Copy writes `context.source` exactly, including interior whitespace and excluding fence markers and the parser's synthetic final newline. Incomplete streaming blocks cannot be copied.

An icon-only Copy button stays at the top right of the block while code scrolls beneath it, and is always visible rather than appearing on hover. Web uses `navigator.clipboard.writeText`, which browsers expose only on secure origins and localhost. Set `showCopyButton={false}` to remove it.

Native uses the optional `expo-clipboard` peer (`>=8.0.0`). Install it with `pnpm exec expo install expo-clipboard`, then rebuild any existing native host so its binary includes the module. Bare React Native apps need Expo modules for this package, or can supply `onCopyCode` with another clipboard library. When neither the platform clipboard nor `onCopyCode` is available, the button is not rendered; native development builds log one warning explaining why.

Supply `onCopyCode` to use your own clipboard service on either platform:

```tsx
<Markdown
  onCopyCode={({ source }) => clipboard.writeText(source)}
  onCopySuccess={() => setNotice('Copied')}
  onCopyError={() => setNotice('Unable to copy')}
>
  {source}
</Markdown>
```

`clipboard` and `setNotice` are consumer-owned services. A rejected clipboard operation triggers the error callback. The icon changes to a check or a cross for two seconds, and the result is announced to assistive technology. Replacing a code block with a custom renderer also replaces its default copy control; the renderer receives `presentation.showCopyButton` so it can honor the setting.

### Optional renderer hooks

`MarkdownBlockContext` contains `source`, `id`, `revision`, and `isComplete`. `MarkdownCodeBlockContext` adds `language: string | undefined`; `MarkdownMathContext` adds `mode: 'inline' | 'display'`. Existing callbacks taking only the first argument remain valid. `MarkdownRenderResult` excludes promises.

The second argument, `MarkdownPresentation`, contains `className` and `theme`. `renderCodeBlock` and `renderMermaid` receive `MarkdownCodeBlockPresentation`, which adds the resolved `showLineNumbers` and `wrapCodeLines` values so custom code surfaces can follow the same layout options. `MarkdownTheme` provides `foreground`, `muted`, `surface`, `border`, `accent`, and `link`. Web values are CSS references such as `var(--color-foreground)`; native values are resolved Uniwind colors. Engines requiring concrete browser colors must resolve the CSS references in their own integration. Native theme changes update resolved colors; web CSS references follow the cascade. Engines own browser color resolution and subscriptions. Theme presentation is separate from structural block identity.

Return `undefined` for the package fallback or `null` to omit output. Mermaid first tries `renderMermaid`, then `renderCodeBlock`, then the default code surface. Math falls back to readable monospace source. Inline math output must be safe within native `Text` and web inline text. Hooks own engine lifecycle and accessibility; do not trigger services during render.

## Features and platform differences

| Feature | Web | Native |
| --- | --- | --- |
| Headings and paragraphs | Semantic Typography headings/paragraphs | Typography presets, header roles, inherited inline text |
| Emphasis, strike-through, inline code, links | Semantic inline elements | Nested text and accessible inline links |
| Quotes and separators | Semantic blockquote and Separator | Token-based containers and Separator |
| Nested lists, ordered starts, tight/loose spacing | Semantic lists with owned visual markers | Separate markers and content containers |
| Task lists | Disabled GFM checkboxes | Read-only checked/unchecked markers with accessibility state |
| Footnotes | Linked superscript numbers, and a Footnotes heading and numbered list with back links at the end | Same numbers, heading, list, and back links; tapping a number or arrow only calls `onLinkPress` |
| Bare-URL autolinking | GFM | Bare URLs remain text; explicit links/autolinks work |
| Tables | Semantic table in a scrolling container | Measured columns, distinguished header, horizontal scrolling |
| Images | HTTP(S)/relative references, intrinsic dimensions, lazy loading and alt fallback | HTTP(S), bounded width, intrinsic aspect ratio, loading label and alt fallback |
| Inline/fenced/indented code | Owned monospace presentation and optional Copy | Same presentation; copying uses the optional `expo-clipboard` peer or a host callback |
| Math | Double-dollar syntax, `\(...\)` inline, standalone `\[...\]` display | Same syntax; display delimiters may occupy their own lines |
| Mermaid | Fenced source or configured hook | Fenced source or configured hook |
| HTML tags | Sanitized elements | Common tags mapped to native Markdown elements |
| Streaming | String updates, structural IDs, completion metadata | Structural keys and separate measurement invalidation |

Single-dollar math remains disabled so currency stays literal. Escaped delimiters and content inside inline/fenced code stay literal. Inline parenthesis math does not cross lines. Unclosed custom expressions remain readable; web may retain their literal delimiters until parsing completes. Math parsing does not imply typesetting. KaTeX and Mermaid engines remain consumer-supplied.

On web, put `presentation.className` on the element wrapping MathML returned from `renderMath` to get the package's math styling. It uses an installed math font (STIX Two Math, Cambria Math, Latin Modern Math, or Noto Sans Math), because browsers can only enlarge display operators and stretch brackets with a font that has math layout data. macOS and Windows normally include one; on systems without any, such as some Linux and Android devices, operators and brackets stay text-sized unless the app loads a math font. Display MathML is 1.21 times the surrounding text size, and the table-cell and fraction padding that Tailwind's reset removes is restored so matrix cells and neighboring fractions stay separated.

Native headings, paragraphs, list markers, and inline code use the package Typography components. Lists on both platforms have an 8px gap between items; separate paragraphs within one item retain paragraph spacing. Native avoids adding adjacent paragraph, heading, and list margins together. Android font padding is disabled inside Markdown so markers and text use the typography line heights. Native inline code uses a rounded, clipped inline container with real horizontal padding; its text remains selectable and its accessibility label retains the original code. Each code span is an inline attachment that can move to the next line as a unit, and its text is selected separately from surrounding paragraph text. Code-block copy buttons still copy exact source.

Display math has no background or rounded corners by default. Its spacing and horizontal overflow behavior remain unchanged, including custom renderers that apply `presentation.className`.

Bullets, numbers, and checkboxes start at the paragraph edge and share one 24px indent, so item text lines up across list types and nested markers line up with their parent item's text. Bullets and numbers use body size and the muted color. Longer numbers grow outward on web and widen their item's indent on native. Read-only task markers use HeroUI field backgrounds, rounded corners, and field shadows, with an accent fill and contrasting checkmark for completed tasks. Their checked state comes from the Markdown source; they do not toggle on press.

### Table scrolling

Tables scroll horizontally within the available width on web and native. The `table` slot styles the outer container. Every row, including the last, has a bottom rule, and the first and last columns sit flush with the surrounding text.

On web, tables and code blocks share one thin scrollbar in the muted color. It appears while the pointer is over the block or the scrolling region has keyboard focus, stays visible on devices without hover, and reserves its space so content does not shift. Chromium and Safari draw a package-styled bar, so it appears even when the operating system hides scrollbars until scrolling. Browsers without `::-webkit-scrollbar` support, such as Firefox, color their standard scrollbar instead and follow the operating system's visibility setting. The table region is focusable, and scrolling uses the browser's own wheel, trackpad, touch, and arrow-key behavior, including right-to-left direction. On native, tables and code blocks use the platform's horizontal scroll indicator.

The native scroll viewport uses physical left-to-right coordinates while the inner table preserves the provider's reading direction; RTL tables initially show their right edge, and the position is kept across layout changes where possible.

Native columns measure text-source previews without mounting duplicate custom engines or images, using a 64-unit minimum and 480-unit natural-width cap; spare container width is distributed across columns. Measurement state resets for content, width, font scale, relevant theme font metrics, and slot changes. Native image loading and measured layout are not established by static checks. Intentionally customized or engine-rendered table content requires runtime layout review. Gesture fidelity, rendered accessibility, and RTL layout still require host runtime review; static checks do not establish them.

## URLs and HTML

Links allow HTTP(S), mailto, and relative references. Images allow HTTP(S), with relative images supported only on web. Data, file, JavaScript, control-character, and backslash URL forms are rejected. Native calls the callback for valid relative links but delegates only absolute supported URLs to `Linking.openURL`; the host can handle relative navigation and return `false`. Native navigation failures are contained. Footnote back links use the package's Icon in the link color. Footnote numbers and back arrows are fragment links, such as `#user-content-user-content-fn-1` and `#user-content-user-content-fnref-1`, with the same URLs on both platforms. Web scrolls to them; native passes them to `onLinkPress` and does not scroll, because Markdown does not own the surrounding scroll view. On native, a link whose label contains a footnote reference, such as `[text[^1]](https://example.com)`, stays as literal text around the reference. Web retains normal browser navigation and modifier-key behavior.

HTML tags render by default on both platforms. Set `allowRawHtml={false}` to show them as text. Tags outside the supported set, such as `<T>` in prose, always stay visible as text, and `script` and `style` content inside a supported block is removed.

Native maps these tags to its Markdown elements: `a`, `b`, `blockquote`, `br`, `cite`, `code`, `del`, `details`, `em`, `h1` to `h6`, `hr`, `i`, `img`, `ins`, `kbd`, `li`, `mark`, `ol`, `p`, `pre`, `s`, `samp`, `small`, `strike`, `strong`, `sub`, `summary`, `sup`, `table` and its parts, `tt`, `u`, `ul`, and `var`. Other supported containers, such as `div` and `figure`, only separate their content. Native reads `href`, `src`, `alt`, `start`, `open`, and table-cell `align`, and ignores other attributes, column spans, and row spans. `details` is a pressable disclosure on native.

On web, raw parsing is followed by the fixed sanitizer schema. Script/event/style attributes and unsafe URLs are removed; only required language/math and standard GFM classes survive. IDs are prefixed against DOM clobbering; fragment links and footnote associations follow the sanitized targets. Consumers cannot replace this pipeline or inject `dangerouslySetInnerHTML`.

## Streaming and verification limits

IDs use node-type ordinals within structural parent paths. Duplicate fences remain distinct; appending blocks leaves preceding IDs stable; edits at the same structural position retain identity while changing content revisions. Inserting/removing preceding same-type siblings can reassign IDs. Arbitrary insertion stability is not promised. Revisions are invalidation hints, not cryptographic identifiers or React keys.

Incomplete streaming blocks defer replacement hooks. With `isStreaming: false`, parsed blocks are treated as complete even without a final closing fence. Tables and source fallbacks continue updating as text grows.

Static builds, typing, parser/rule contracts, clipboard service boundaries, URL/sanitizer policy, measurement calculations, stylesheet contracts, and provenance are checked without mounting a renderer. These checks do not verify rendered accessibility, image loading, actual clipboard availability, native compilation, diagram fidelity, mount preservation, or streaming frame performance. Browser/device/simulator testing is not claimed.

## Application migration checklist

1. Replace the application Markdown import with the package root or `/markdown` export; continue passing plain Markdown strings from the composer.
2. Load the normal package stylesheet; remove injected `.md-content` CSS, per-role style maps, and theme wrappers. Use theme tokens or explicit slots for intentional differences.
3. Return `false` from `onLinkPress` when the host handles or rejects navigation. Cancellation now works on web as well as native.
4. Install the optional `expo-clipboard` peer for native copying, supply `onCopyCode` to use a host clipboard service, or set `showCopyButton={false}`. Move toast/notice behavior into success/error callbacks.
5. Supply existing Math/Mermaid engines through typed hooks, adapt presentation colors for each engine, and keep inline output text-safe. Remove engine and app service imports from the core renderer.
6. Sanitized HTML is on by default; pass `allowRawHtml={false}` where tags must stay literal. The reference application's arbitrary HTML styling is not retained.
7. Review the documented native autolink limitation, handle footnote links in `onLinkPress` if native should scroll to them, and custom math syntax; single-dollar math remains literal.
8. Run host runtime accessibility, clipboard, table/image layout, RTL, and streaming checks separately before claiming application parity.

For source pins and upgrade procedures, see [Markdown provenance](../upstream/markdown.md).

## Callouts

Markdown automatically recognizes `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION` on the first line of a blockquote. Markers are case-sensitive and must occupy the line, optionally followed by spaces or tabs and a custom title. Any other uppercase marker made of letters, digits, `_`, or `-`, such as `[!UNKNOWN]` or `[!SEE_ALSO]`, renders a gray `default` callout with an info icon, titled after the marker (`Unknown`, `See also`) unless a custom title follows. Lowercase or malformed markers, escaped markers, markers inside code, and markers after introductory quote content remain ordinary Markdown. Separate callouts follow CommonMark blockquote boundaries: use an unquoted blank line between them.

```markdown
> [!NOTE] Authentication
> Access tokens expire after **30 minutes**.
>
> Refresh your token before making another request.
>
> - Store tokens securely.
> - Never expose credentials.
```

Callouts retain nested paragraphs, lists, links, inline formatting, and fenced code, including existing code-rendering and copy callbacks. They have a static icon/title header and an expanded body. Titles are plain text; default labels are Note, Tip, Important, Warning, and Caution; a directly composed `default` callout without a title reads Info. Supply a custom title for localized content. Empty callouts display their header only.

`Callout`, `CalloutType`, and `CalloutProps` are exported from the package root and `@nh-kng/react-native-heroui/markdown`. `Callout` accepts `type: 'note' | 'tip' | 'important' | 'warning' | 'caution' | 'default'`, optional `title: string`, and required `children: React.ReactNode` for direct composition.

```tsx
import { Callout, Typography } from '@nh-kng/react-native-heroui';

<Callout type="tip" title="Keep it secure">
  <Typography.Paragraph>Store tokens securely.</Typography.Paragraph>
</Callout>;
```

Callouts share the blockquote shape by default: a 3px inline-start border, the large radius token (`--radius-lg`), and the same padding and vertical margin, tinted with a subtle semantic background and a semantic start border. They keep Alert typography for the icon and title. Note and Important keep blue and purple identities independently of the app accent through `--callout-note` and `--callout-important`; both have light/dark defaults. Override these variables, or their optional `-soft` and `-foreground` variants, in your theme. Tip, Warning, and Caution use the existing success, warning, and danger tokens; Default uses `--default-soft` with a muted border, icon, and title. Body text uses the regular Markdown foreground. The `callout`, `calloutHeader`, `calloutIcon`, `calloutTitle`, and `calloutBody` class-name slots customize Markdown callout presentation.

Parser parity, component composition, public types, and theme-token wiring are checked statically. Browser/device appearance, assistive-technology behavior, and native compilation have not been runtime-verified.

Callout recognition uses each parser’s blockquote AST and shared marker rules. For recognized markers, a second parse masks the title-line characters while preserving line breaks and source offsets, then removes the marker line. Paragraph placeholders retain CommonMark lazy continuations inside their original blockquote. This keeps custom titles separate from body formatting and preserves code-block metadata without replacing either platform’s parser.

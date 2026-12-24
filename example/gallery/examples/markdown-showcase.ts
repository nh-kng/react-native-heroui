/** Themed-defaults showcase content, grouped into gallery sections and subsections. */
export interface MarkdownShowcaseSection {
  title: string;
  description?: string;
  body?: string;
  subsections?: { title: string; body: string }[];
}

export const markdownShowcaseIntro = `
# Markdown

Write **rich text** with headings, lists, quotes, and [links](https://heroui.com). Use Appearance to see how the same source follows the gallery theme.
`;

export const markdownBasics: MarkdownShowcaseSection[] = [
  {
    title: 'Typography and Text Formatting',
    subsections: [
      {
        title: 'Basic Formatting',
        body: `
This is a regular paragraph containing **bold text**, *italic text*, ***bold and italic text***, ~~strikethrough text~~, and \`inline code\`.

You can also combine different formatting styles:

- **Bold with *nested italics***
- *Italic with **nested bold***
- ~~Strikethrough with **bold text**~~
- **Bold with \`inline code\`**
- A [standard hyperlink](https://heroui.com)
- An [OpenAI documentation link](https://platform.openai.com/docs)

Markdown should preserve whitespace, punctuation, and formatting while maintaining consistent typography.
`,
      },
      {
        title: 'Heading Hierarchy',
        body: `
# Heading Level 1
## Heading Level 2
### Heading Level 3
#### Heading Level 4
##### Heading Level 5
###### Heading Level 6

Regular text following the heading hierarchy should have appropriate spacing.
`,
      },
      {
        title: 'Escaped Characters',
        body: `
These characters should remain literal:

\\*Not italic\\*

\\**Not bold\\**

\\# Not a heading

\\- Not a list item

\\\`Not inline code\\\`

Special characters:

- Ampersand: &
- Less than: &lt;
- Greater than: &gt;
- Copyright: ©
- Trademark: ™
- Registered: ®
- Emoji: 🚀 🎨 ✨ 💙
`,
      },
      {
        title: 'Long Paragraph',
        body: `
A well-designed Markdown renderer should handle long paragraphs gracefully without introducing unexpected line breaks, inconsistent spacing, or horizontal overflow. Typography should remain readable across mobile, tablet, and desktop layouts. The renderer should correctly manage line height, font weight, text selection, and wrapping behavior while preserving the semantic structure of the original Markdown content.

This paragraph includes a very long token to test overflow behavior:

\`supercalifragilisticexpialidocious_really_long_identifier_without_any_natural_breakpoints_1234567890\`
`,
      },
    ],
  },
  {
    title: 'Blockquotes',
    subsections: [
      {
        title: 'Simple Blockquote',
        body: `
> Good design is as little design as possible.
`,
      },
      {
        title: 'Multiline Blockquote',
        body: `
> Markdown allows content to be written in a simple, readable format.
>
> A renderer transforms that content into structured visual elements.
>
> Each element should inherit the appropriate typography and color tokens.
`,
      },
      {
        title: 'Nested Blockquotes',
        body: `
> Level 1: Primary quotation.
>
> > Level 2: Nested quotation.
> >
> > > Level 3: Deeply nested quotation.
>
> Back to Level 1.
`,
      },
      {
        title: 'Rich Blockquote',
        body: `
> ### Important Notice
>
> This blockquote contains **bold text**, *italic text*, and \`inline code\`.
>
> - First item
> - Second item
> - Third item
>
> The quotation should preserve nested content correctly.
`,
      },
    ],
  },
  {
    title: 'Lists',
    subsections: [
      {
        title: 'Unordered List',
        body: `
- Apple
- Banana
- Cherry
- Dragon fruit
- Elderberry
`,
      },
      {
        title: 'Ordered List',
        body: `
1. Initialize the application.
2. Configure the theme.
3. Register components.
4. Render Markdown content.
5. Verify responsive behavior.
`,
      },
      {
        title: 'Custom Starting Number',
        body: `
7. This list starts at seven.
8. The second item is eight.
9. The third item is nine.
`,
      },
      {
        title: 'Nested Unordered List',
        body: `
- Frontend
  - React
    - Components
    - Hooks
      - \`useState\`
      - \`useEffect\`
      - \`useMemo\`
  - React Native
    - iOS
    - Android
    - Web
- Backend
  - Node.js
  - Python
  - PostgreSQL
`,
      },
      {
        title: 'Mixed Nested Lists',
        body: `
1. Project setup
   - Initialize repository
   - Install dependencies
     1. Runtime dependencies
     2. Development dependencies
   - Configure environment variables

2. Development
   - Build components
     - Buttons
     - Inputs
     - Cards
   - Add tests

3. Deployment
   1. Build production artifacts
   2. Run verification
   3. Deploy application
`,
      },
      {
        title: 'Task Lists',
        body: `
- [x] Configure typography
- [x] Implement headings
- [x] Implement lists
- [x] Add syntax highlighting
- [ ] Support mathematical expressions
- [ ] Support Mermaid diagrams
- [ ] Test accessibility
- [ ] Verify mobile rendering

### Nested Task Lists

- [x] Markdown renderer
  - [x] Paragraphs
  - [x] Headings
  - [x] Inline formatting
  - [ ] Advanced extensions
    - [ ] Mermaid
    - [ ] Mathematics
    - [ ] Footnotes
`,
      },
      {
        title: 'Lists Containing Paragraphs',
        body: `
1. **First item**

   This item contains an additional paragraph.

   The paragraph should remain associated with the first list item.

2. **Second item**

   This item contains a code block:

   \`\`\`ts
   const enabled = true;
   \`\`\`

3. **Third item**

   > This item contains a blockquote.
`,
      },
    ],
  },
  {
    title: 'Tables',
    subsections: [
      {
        title: 'Basic Table',
        body: `
| Feature | Description | Status |
|---|---|---|
| Typography | Headings and paragraphs | Complete |
| Lists | Ordered and unordered | Complete |
| Tables | GFM table support | Complete |
| Code | Syntax highlighting | Complete |
| Mathematics | LaTeX rendering | Planned |
| Diagrams | Mermaid support | Planned |
`,
      },
      {
        title: 'Column Alignment',
        body: `
| Left aligned | Center aligned | Right aligned |
|:---|:---:|---:|
| Apple | 10 | $2.50 |
| Banana | 20 | $3.75 |
| Cherry | 30 | $12.00 |
| Dragon fruit | 5 | $15.99 |
`,
      },
      {
        title: 'Long Table Content',
        body: `
| Component | Platform | Behavior | Additional Notes |
|:---|:---:|:---|:---|
| Button | Web | Interactive | Supports multiple visual variants and loading states |
| Input | Native | Editable | Supports validation, accessibility labels, and keyboard interaction |
| Modal | Both | Overlay | Should handle focus management and responsive layouts |
| Markdown | Both | Rich content | Supports paragraphs, tables, code blocks, mathematical notation, and custom renderers |
`,
      },
      {
        title: 'Inline Formatting in Tables',
        body: `
| Syntax | Example | Result |
|---|---|---|
| Bold | \`**text**\` | **text** |
| Italic | \`*text*\` | *text* |
| Strike | \`~~text~~\` | ~~text~~ |
| Code | \`\` \`value\` \`\` | \`value\` |
| Link | \`[HeroUI](https://heroui.com)\` | [HeroUI](https://heroui.com) |
`,
      },
      {
        title: 'Horizontal Scrolling',
        body: `
The wide table below scrolls horizontally inside its rounded container when it overflows. On web, its scrollbar appears on hover or keyboard focus; on touch screens, swipe to scroll.

| Component | Web | iOS | Android | Keyboard | Screen reader | Theme | Streaming | Content | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Markdown | Supported | Supported | Supported | Scroll controls | Adjustable position | Light and dark | Incremental updates | **Rich text** and [links](https://heroui.com) | Scroll to read every column |
| Tables | Semantic table | Measured rows | Measured rows | Arrows and scrollbar | Labeled controls | Shared tokens | Preserved position | Selectable web text | Controls appear only on overflow |

This small table fits without scroll controls when space permits:

| Key | Value |
|---|---|
| A | 1 |
| B | 2 |
`,
      },
    ],
  },
  {
    title: 'Images',
    subsections: [
      {
        title: 'Basic Image',
        body: `
![Mountain landscape](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80)
`,
      },
      {
        title: 'Wide Landscape Image',
        body: `
![Mountain valley](https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80)
`,
      },
      {
        title: 'Portrait Image',
        body: `
![Portrait photography](https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80)
`,
      },
      {
        title: 'Image With a Link',
        body: `
[![Nature photography](https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80)](https://unsplash.com)
`,
      },
      {
        title: 'Missing Image Fallback',
        body: `
![This image should display alternative text](https://example.invalid/missing-image.png)
`,
      },
    ],
  },
  {
    title: 'Links and References',
    subsections: [
      {
        title: 'Inline Links',
        body: `
Visit [HeroUI](https://heroui.com) for UI components.

Read the [React documentation](https://react.dev).

Explore [TypeScript](https://www.typescriptlang.org).
`,
      },
      {
        title: 'Reference Links',
        body: `
You can visit [GitHub][github] or read the [MDN documentation][mdn].

[github]: https://github.com
[mdn]: https://developer.mozilla.org
`,
      },
      {
        title: 'Automatic Links',
        body: `
<https://github.com>

<https://react.dev>

<hello@example.com>
`,
      },
    ],
  },
  {
    title: 'Horizontal Rules',
    body: `
The following examples represent horizontal separators.

---

***

___

Content after a horizontal rule should have consistent vertical spacing.
`,
  },
  {
    title: 'Footnotes',
    body: `
Here is a sentence with a footnote.[^1]

Another sentence contains a longer explanation.[^note]

[^1]: This is a simple footnote.

[^note]: This is a longer footnote containing additional information about the Markdown rendering system.

    A footnote can also contain multiple paragraphs.
`,
  },
  {
    title: 'Definition Lists',
    body: `
Some Markdown extensions support definition lists.

Markdown
: A lightweight markup language for structured text.

Renderer
: A component responsible for transforming Markdown syntax into visual elements.

Theme
: A set of design tokens controlling typography, colors, spacing, and surfaces.
`,
  },
  {
    title: 'HTML Compatibility',
    body: `
Some Markdown processors support inline HTML.

<details>
<summary>Click to expand</summary>

This content is inside a collapsible section.

- Item one
- Item two
- Item three

</details>

<kbd>Ctrl</kbd> + <kbd>C</kbd>

H<sub>2</sub>O

E = mc<sup>2</sup>

<mark>Highlighted text</mark>
`,
  },
  {
    title: 'Unicode and Internationalization',
    subsections: [
      {
        title: 'Vietnamese',
        body: `
Xin chào! Đây là một đoạn văn bản tiếng Việt có dấu nhằm kiểm tra khả năng hiển thị phông chữ và khoảng cách dòng.

**Tiếng Việt in đậm**, *tiếng Việt in nghiêng*, và ~~văn bản bị gạch ngang~~.

Các ký tự: ă â ê ô ơ ư đ Ă Â Ê Ô Ơ Ư Đ.
`,
      },
      {
        title: 'Japanese',
        body: `
こんにちは、世界！

これは日本語のテキスト表示テストです。
`,
      },
      {
        title: 'Korean',
        body: `
안녕하세요, 세계!

마크다운 렌더링 테스트입니다.
`,
      },
      {
        title: 'Chinese',
        body: `
你好，世界！

这是一个 Markdown 渲染测试。
`,
      },
      {
        title: 'Arabic',
        body: `
مرحبًا بالعالم!

هذا اختبار لعرض النص العربي من اليمين إلى اليسار.
`,
      },
      {
        title: 'Emoji',
        body: `
😀 😎 🚀 🎉 ❤️ 💙 💚 ⭐ 🔥

👨‍💻 👩‍🚀 🧑‍🎨

🇻🇳 🇺🇸 🇯🇵
`,
      },
    ],
  },
  {
    title: 'Accessibility Test',
    body: `
Markdown content should remain accessible to screen readers and keyboard navigation.

1. Headings should preserve their semantic hierarchy.
2. Links should have meaningful accessible names.
3. Images should expose alternative text.
4. Code blocks should support text selection.
5. Tables should preserve their row and column relationships.
6. Interactive elements should support keyboard navigation.
7. Contrast should remain sufficient in light and dark appearance modes.
`,
  },
  {
    title: 'Long Task List',
    body: `
- [ ] Headings have consistent typography.
- [ ] Paragraph spacing is correct.
- [ ] Inline formatting renders correctly.
- [ ] Nested lists preserve indentation.
- [ ] Task lists display their checkbox states.
- [ ] Tables support horizontal scrolling.
- [ ] Code blocks preserve whitespace.
- [ ] Syntax highlighting follows the active theme.
- [ ] Inline code has appropriate contrast.
- [ ] Mathematical expressions render correctly.
- [ ] Mermaid diagrams render without overflow.
- [ ] Images preserve aspect ratio.
- [ ] Links are interactive.
- [ ] Blockquotes have clear visual hierarchy.
- [ ] Long text wraps correctly.
- [ ] Unicode characters render properly.
- [ ] Dark mode follows theme tokens.
- [ ] Mobile layouts remain responsive.
- [ ] Streaming content does not cause excessive layout shifts.
`,
  },
];

export const markdownCodeBlocks: MarkdownShowcaseSection[] = [
  {
    title: 'Code Blocks',
    subsections: [
      {
        title: 'TypeScript',
        body: `
\`\`\`ts
interface User {
  id: string;
  name: string;
  email?: string;
  roles: Array<"admin" | "user">;
}

const users: User[] = [
  {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    roles: ["admin"],
  },
  {
    id: "2",
    name: "Bob",
    roles: ["user"],
  },
];

function getUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

console.log(getUserById("1"));
\`\`\`
`,
      },
      {
        title: 'JavaScript',
        body: `
\`\`\`javascript
async function fetchUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error(\`Request failed: \${response.status}\`);
  }

  return response.json();
}

fetchUsers()
  .then(console.log)
  .catch(console.error);
\`\`\`
`,
      },
      {
        title: 'React JSX',
        body: `
\`\`\`tsx
import { useState } from "react";

interface CounterProps {
  initialValue?: number;
}

export function Counter({
  initialValue = 0,
}: CounterProps) {
  const [count, setCount] = useState(initialValue);

  return (
    <div className="flex items-center gap-3">
      <button onClick={() => setCount((n) => n - 1)}>
        Decrease
      </button>

      <span>{count}</span>

      <button onClick={() => setCount((n) => n + 1)}>
        Increase
      </button>
    </div>
  );
}
\`\`\`
`,
      },
      {
        title: 'Python',
        body: `
\`\`\`python
from dataclasses import dataclass
from typing import Optional

@dataclass
class User:
    id: str
    name: str
    email: Optional[str] = None

def greet(user: User) -> str:
    return f"Hello, {user.name}!"

if __name__ == "__main__":
    user = User(id="1", name="Alice")
    print(greet(user))
\`\`\`
`,
      },
      {
        title: 'JSON',
        body: `
\`\`\`json
{
  "name": "markdown-showcase",
  "version": "1.0.0",
  "features": {
    "typography": true,
    "tables": true,
    "syntaxHighlighting": true,
    "mathematics": true,
    "mermaid": true
  },
  "platforms": ["web", "ios", "android"]
}
\`\`\`
`,
      },
      {
        title: 'YAML',
        body: `
\`\`\`yaml
application:
  name: markdown-showcase
  version: 1.0.0

theme:
  mode: system
  primaryColor: "#1E90FF"

features:
  markdown: true
  syntaxHighlighting: true
  mathematics: true
  diagrams: true
\`\`\`
`,
      },
      {
        title: 'Bash',
        body: `
\`\`\`bash
pnpm install
pnpm run build
pnpm run test

git status
git add .
git commit -m "feat: add markdown renderer"
\`\`\`
`,
      },
      {
        title: 'SQL',
        body: `
\`\`\`sql
SELECT
    users.id,
    users.name,
    COUNT(messages.id) AS message_count
FROM users
LEFT JOIN messages
    ON messages.user_id = users.id
WHERE users.active = TRUE
GROUP BY users.id, users.name
ORDER BY message_count DESC
LIMIT 10;
\`\`\`
`,
      },
      {
        title: 'HTML',
        body: `
\`\`\`html
<article class="markdown-content">
  <header>
    <h1>Markdown Showcase</h1>
  </header>

  <section>
    <p>Hello, <strong>world!</strong></p>
  </section>
</article>
\`\`\`
`,
      },
      {
        title: 'CSS',
        body: `
\`\`\`css
.markdown-content {
  color: var(--foreground);
  font-size: 1rem;
  line-height: 1.75;
}

.markdown-content pre {
  overflow-x: auto;
  border-radius: 0.75rem;
  padding: 1rem;
}

.markdown-content code {
  font-family: ui-monospace, monospace;
}
\`\`\`
`,
      },
      {
        title: 'Diff',
        body: `
\`\`\`diff
- const theme = "light";
+ const theme = "system";

- const enabled = false;
+ const enabled = true;
\`\`\`
`,
      },
      {
        title: 'Long Code Line',
        body: `
The following code tests horizontal scrolling:

\`\`\`ts
const veryLongConfigurationVariable = { application: "markdown-renderer", platform: "react-native-web", appearance: "system", features: ["tables", "mathematics", "syntax-highlighting", "mermaid-diagrams", "nested-lists", "responsive-images"], enabled: true };
\`\`\`
`,
      },
      {
        title: 'Code Without Language',
        body: `
\`\`\`
Plain text content
No syntax highlighting
Preserve indentation

    Nested indentation

Special symbols: < > & { } [ ] ( )
\`\`\`
`,
      },
    ],
  },
];

export const markdownLatex: MarkdownShowcaseSection[] = [
  {
    title: 'Mathematical Expressions',
    description: 'Typeset by passing KaTeX on web and MathJax on native to the renderMath hook, which the snippets omit. Without a hook, Markdown shows the TeX source.',
    subsections: [
      {
        title: 'Inline Mathematics',
        body: `
The Pythagorean theorem is \\(a^2 + b^2 = c^2\\).

Euler's identity is \\(e^{i\\pi} + 1 = 0\\).

A quadratic function can be written as \\(f(x) = ax^2 + bx + c\\).

The Greek letters \\(\\alpha\\), \\(\\beta\\), \\(\\gamma\\), and \\(\\theta\\) should render correctly.
`,
      },
      {
        title: 'Display Mathematics',
        body: `
\\[
x^2 + y^2 = z^2
\\]
`,
      },
      {
        title: 'Quadratic Formula',
        body: `
\\[
x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}
\\]
`,
      },
      {
        title: 'Summation',
        body: `
\\[
\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}
\\]
`,
      },
      {
        title: 'Integral',
        body: `
\\[
\\int_0^1 x^2 \\, dx = \\frac{1}{3}
\\]
`,
      },
      {
        title: 'Matrix',
        body: `
\\[
A =
\\begin{bmatrix}
1 & 2 & 3 \\\\
4 & 5 & 6 \\\\
7 & 8 & 9
\\end{bmatrix}
\\]
`,
      },
      {
        title: 'Limits',
        body: `
\\[
\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1
\\]
`,
      },
      {
        title: 'Probability',
        body: `
\\[
P(A \\mid B) =
\\frac{P(B \\mid A)P(A)}{P(B)}
\\]
`,
      },
      {
        title: 'Piecewise Function',
        body: `
\\[
f(x) =
\\begin{cases}
x^2, & x \\geq 0 \\\\
-x, & x < 0
\\end{cases}
\\]
`,
      },
      {
        title: 'Inline and Display Together',
        body: `
**Itô's lemma.** Let \\(X_t\\) be an Itô process with drift \\(\\mu_t\\) and volatility \\(\\sigma_t\\), driven by a Brownian motion \\(B_t\\):

\\[
dX_t = \\mu_t \\, dt + \\sigma_t \\, dB_t
\\]

If \\(f(t, x)\\) is once continuously differentiable in \\(t\\) and twice in \\(x\\), then \\(f(t, X_t)\\) is also an Itô process, and

\\[
df = \\left( \\frac{\\partial f}{\\partial t} + \\mu_t \\frac{\\partial f}{\\partial x} + \\frac{\\sigma_t^2}{2} \\frac{\\partial^2 f}{\\partial x^2} \\right) dt + \\sigma_t \\frac{\\partial f}{\\partial x} \\, dB_t
\\]

The extra term \\(\\frac{\\sigma_t^2}{2} \\frac{\\partial^2 f}{\\partial x^2}\\) has no counterpart in the ordinary chain rule.
`,
      },
      {
        title: 'Currency Escaping',
        body: `
A product costs $5.

Two products cost $10.

This sentence contains $20 and $30 without intending mathematical rendering.
`,
      },
    ],
  },
];

export const markdownMermaid: MarkdownShowcaseSection[] = [
  {
    title: 'Mermaid Diagrams',
    description: 'Drawn on web by passing Mermaid to the renderMermaid hook, which the snippets omit. Without a hook, and on native here, Markdown shows the diagram source.',
    subsections: [
      {
        title: 'Flowchart',
        body: `
\`\`\`mermaid
flowchart TD
    A[User Input] --> B[Markdown Parser]
    B --> C{Node Type}
    C -->|Text| D[Typography Renderer]
    C -->|Code| E[Code Renderer]
    C -->|Math| F[Math Renderer]
    C -->|Diagram| G[Mermaid Renderer]
    D --> H[Rendered Output]
    E --> H
    F --> H
    G --> H
\`\`\`
`,
      },
      {
        title: 'Sequence Diagram',
        body: `
\`\`\`mermaid
sequenceDiagram
    participant User
    participant UI
    participant API
    participant Database

    User->>UI: Send message
    UI->>API: POST /messages
    API->>Database: Save message
    Database-->>API: Success
    API-->>UI: Response
    UI-->>User: Display message
\`\`\`
`,
      },
      {
        title: 'State Diagram',
        body: `
\`\`\`mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Start request
    Loading --> Success: Request completed
    Loading --> Error: Request failed
    Error --> Loading: Retry
    Success --> Idle: Reset
\`\`\`
`,
      },
      {
        title: 'Class Diagram',
        body: `
\`\`\`mermaid
classDiagram
    class MarkdownRenderer {
        +string content
        +render()
        +parse()
    }

    class CodeRenderer {
        +string language
        +highlight()
    }

    class MathRenderer {
        +renderLatex()
    }

    MarkdownRenderer --> CodeRenderer
    MarkdownRenderer --> MathRenderer
\`\`\`
`,
      },
      {
        title: 'Pie Chart',
        body: `
\`\`\`mermaid
pie title Markdown Feature Coverage
    "Typography" : 30
    "Code Blocks" : 25
    "Tables" : 15
    "Mathematics" : 15
    "Diagrams" : 15
\`\`\`
`,
      },
    ],
  },
];

export const markdownStreaming: MarkdownShowcaseSection[] = [
  {
    title: 'Streaming Markdown Edge Cases',
    description:
      'Markdown can receive incomplete syntax while text is still being generated. Start each example to watch it arrive.',
    subsections: [
      {
        title: 'Partial Bold',
        body: `
Bold text can arrive **one piece at a time**, so the opening marks show up **before the closing ones**. The words turn bold as soon as the pair is complete.
`,
      },
      {
        title: 'Partial Code Fence',
        body: `
Here is a small helper:

\`\`\`ts
export function greet(name: string) {
  const message = \`Hello, \${name}!\`;
  return message;
}
\`\`\`

Text after the closing fence continues as a normal paragraph.
`,
      },
      {
        title: 'Partial Table',
        body: `
Here is the current status:

| Name | Role | Status |
| --- | --- | --- |
| Alice | Design | Ready |
| Bob | Engineering | In review |
| Carol | Research | Planned |

Rows are added to the table as they arrive.
`,
      },
      {
        title: 'Partial Mathematics',
        body: `
The Pythagorean theorem says \\(x^2 + y^2 = z^2\\) for every right triangle.

\\[
z = \\sqrt{x^2 + y^2}
\\]

Formulas are typeset once the closing delimiter arrives.
`,
      },
      {
        title: 'Partial Link',
        body: `
Read the [SearchField documentation](https://heroui.com/en/docs/native/components/search-field) for its parts, or browse the [composition guide](https://heroui.com/en/docs/native/getting-started/composition) first.
`,
      },
    ],
  },
];

export const markdownCustomization: MarkdownShowcaseSection[] = [
  {
    title: 'Nested Formatting Stress Test',
    body: `
> ## Complex Content
>
> This blockquote contains several Markdown structures.
>
> ### Checklist
>
> - [x] Parse text
> - [x] Render components
> - [ ] Validate responsive layout
>
> ### Code
>
> \`\`\`typescript
> function greet(name: string) {
>   return \`Hello, \${name}!\`;
> }
> \`\`\`
>
> ### Mathematics
>
> \\[
> E = mc^2
> \\]
>
> ### Nested Quote
>
> > This is another level of quotation.
>
> End of complex content.
`,
  },
];

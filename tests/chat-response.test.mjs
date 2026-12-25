import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

const source = await readFile(
  new URL('../example/gallery/prototypes/chat-response.ts', import.meta.url),
  'utf8'
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { parseChatResponse, trimPartialTag } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
);

const reply = `<details>
<summary>Worked for 3m 2s</summary>

First thought.

<details><summary>Search finished</summary>

Sent message

Read \`page\`

</details>

Second thought.

</details>

The **answer**.`;

test('keeps thinking text and nested tool calls in order', () => {
  assert.deepEqual(parseChatResponse(reply), {
    thinking: {
      summary: 'Worked for 3m 2s',
      isOpen: false,
      isComplete: true,
      parts: [
        { type: 'text', text: 'First thought.' },
        {
          type: 'tool',
          summary: 'Search finished',
          isOpen: false,
          isComplete: true,
          steps: ['Sent message', 'Read `page`'],
        },
        { type: 'text', text: 'Second thought.' },
      ],
    },
    text: 'The **answer**.',
  });
});

test('never shows part of a tag while a reply streams', () => {
  for (let end = 0; end <= reply.length; end += 1) {
    const { thinking, text } = parseChatResponse(trimPartialTag(reply.slice(0, end)));
    const visible = [
      text,
      thinking?.summary ?? '',
      ...(thinking?.parts ?? []).flatMap((part) =>
        part.type === 'text' ? part.text : [part.summary, ...part.steps]
      ),
    ].join('\n');
    assert.doesNotMatch(visible, /[<>]/, `prefix of ${end} characters`);
  }
});

test('reports blocks that are still open', () => {
  const { thinking, text } = parseChatResponse(reply.slice(0, reply.indexOf('Read')));
  assert.equal(thinking.isComplete, false);
  assert.equal(thinking.parts.at(-1).isComplete, false);
  assert.deepEqual(thinking.parts.at(-1).steps, ['Sent message']);
  assert.equal(text, '');
});

test('reads the open attribute of each block', () => {
  const { thinking } = parseChatResponse(
    '<details open>\n\n<details open>\n\nStep\n\n</details>\n\n</details>'
  );
  assert.equal(thinking.isOpen, true);
  assert.equal(thinking.parts[0].isOpen, true);
});

test('ignores tags inside code', () => {
  const thought = 'Use `</details>`:\n\n```html\n</details>\n```';
  const { thinking, text } = parseChatResponse(`<details>\n\n${thought}\n\n</details>\n\nDone`);
  assert.deepEqual(thinking.parts, [{ type: 'text', text: thought }]);
  assert.equal(text, 'Done');
});

test('treats text without a leading details block as the answer', () => {
  const answer = 'a < b and <kbd>C</kbd>\n\n<details>\n\nMore\n\n</details>';
  assert.deepEqual(parseChatResponse(answer), { text: answer });
  assert.equal(trimPartialTag('a < b'), 'a < b');
  assert.equal(trimPartialTag('press <kbd'), 'press <kbd');
});

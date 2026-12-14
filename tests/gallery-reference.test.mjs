import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = new URL('../', import.meta.url);

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, root), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}

const { docsExamples } = await loadTypeScript('example/gallery/docs-examples/catalog.ts');
const { components } = await loadTypeScript('example/gallery/component-names.ts');
const { expandedPages } = await loadTypeScript('example/gallery/expanded/pages.ts');
const { anatomies } = await loadTypeScript('example/gallery/docs-examples/reference/anatomy.ts');
const { apiReference } = await loadTypeScript('example/gallery/docs-examples/reference/api.ts');
const { stylingReference } = await loadTypeScript(
  'example/gallery/docs-examples/reference/styling.ts'
);

test('every catalog page has anatomy and platform styling references', () => {
  for (const reference of [anatomies, stylingReference]) {
    assert.deepEqual(Object.keys(reference).sort(), Object.keys(docsExamples).sort());
  }
  const publicParts = new Set(
    Object.values(apiReference)
      .flat()
      .map((part) => part.name)
  );
  for (const [name, snippet] of Object.entries(anatomies)) {
    assert.ok(snippet.trim(), `${name} has anatomy`);
    for (const tag of snippet.matchAll(/<([A-Z][\w]*(?:\.[A-Z][\w]*)*)\b/g)) {
      assert.ok(publicParts.has(tag[1]), `${name} anatomy uses public part ${tag[1]}`);
    }
  }
});

test('every gallery component page has public part props', () => {
  assert.deepEqual(
    Object.keys(apiReference).sort(),
    [...components, ...Object.keys(expandedPages)].sort()
  );
  for (const [name, parts] of Object.entries(apiReference)) {
    assert.ok(
      parts.some((part) => part.name === name),
      `${name} has a root reference`
    );
    assert.equal(new Set(parts.map((part) => part.name)).size, parts.length);
    for (const part of parts) {
      if (part.aliasOf)
        assert.ok(
          parts.some((target) => target.name === part.aliasOf),
          `${part.name} alias resolves`
        );
      for (const prop of part.props) {
        assert.ok(prop.type.trim(), `${part.name}.${prop.name} has a type`);
        assert.ok(prop.description.trim(), `${part.name}.${prop.name} has a description`);
        assert.equal(typeof prop.default, 'string');
        assert.ok(['both', 'web', 'native'].includes(prop.platforms));
      }
    }
  }
});

test('styling follows aliases and composed style imports without expanding unrelated barrels', () => {
  const webClasses = (name) => stylingReference[name].web.map((item) => item.name);
  assert.ok(webClasses('Button').includes('button'));
  assert.ok(stylingReference.Button.native.includes('button__root'));
  assert.ok(webClasses('Card').includes('card__content'));
  assert.ok(stylingReference.Card.native.includes('card__header'));
  assert.ok(webClasses('Calendar').includes('calendar__cell'));
  assert.ok(webClasses('Calendar').includes('calendar-year-picker__year-cell'));
  assert.ok(!webClasses('Calendar').includes('accordion'));
  assert.ok(!webClasses('Button').includes('calendar'));
  assert.deepEqual(stylingReference.Calendar.native, []);
  assert.equal(stylingReference.Calendar.nativeCss, '');
  assert.equal(stylingReference.Card.nativeCss, '');
  assert.match(stylingReference.Button.nativeCss, /\.button__root \{/);
});

test('API types preserve nullable controlled values and callback parameters', () => {
  const calendar = apiReference.Calendar.find((part) => part.name === 'Calendar');
  for (const name of ['value', 'defaultValue', 'onValueChange']) {
    const prop = calendar.props.find((prop) => prop.name === name);
    assert.match(prop.type, /DateValue \| null/, `Calendar.${name} retains its nullable contract`);
  }
});

test('generated gallery references match the current public types and styles', () => {
  execFileSync(process.execPath, ['scripts/generate-gallery-reference.mjs', '--check'], {
    cwd: fileURLToPath(root),
    stdio: 'pipe',
    timeout: 60_000,
  });
});

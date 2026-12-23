import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { keyboardTypeToInputMode } from '../build/web/components/input/input-mapping.js';
import { headingTypeToLevel, paragraphTypeToSize } from '../build/web/components/typography/typography-mapping.js';

test('keyboard types map to web input modes', () => {
  assert.equal(keyboardTypeToInputMode('email-address'), 'email');
  assert.equal(keyboardTypeToInputMode('number-pad'), 'numeric');
  assert.equal(keyboardTypeToInputMode('phone-pad'), 'tel');
  assert.equal(keyboardTypeToInputMode('url'), 'url');
  assert.equal(keyboardTypeToInputMode('default'), 'text');
  assert.equal(keyboardTypeToInputMode('visible-password'), undefined);
  assert.equal(keyboardTypeToInputMode(undefined), undefined);
});

test('typography types map to upstream levels and sizes', () => {
  assert.equal(headingTypeToLevel('h1'), 1);
  assert.equal(headingTypeToLevel('h6'), 6);
  assert.equal(paragraphTypeToSize('body'), 'base');
  assert.equal(paragraphTypeToSize('body-sm'), 'sm');
  assert.equal(paragraphTypeToSize('body-xs'), 'xs');
});

test('native typography types resolve to the iOS and Android text scale', () => {
  const read = (path) => readFileSync(new URL(`../styles/shared/${path}`, import.meta.url), 'utf8');
  const types = read('components/text.css');
  const variables = read('variables.css');
  const scale = {
    h1: ['4xl', [28, 34], [28, 36]],
    h2: ['3xl', [22, 28], [22, 28]],
    h3: ['2xl', [20, 25], [19, 26]],
    h4: ['xl', [19, 24], [18, 25]],
    h5: ['lg', [18, 23], [17, 25]],
    h6: ['base', [17, 22], [16, 24]],
    body: ['base', [17, 22], [16, 24]],
    'body-sm': ['sm', [15, 20], [14, 20]],
    'body-xs': ['xs', [12, 16], [11, 16]],
  };
  const block = (css, opening) => {
    const start = css.indexOf(opening);
    assert.ok(start >= 0, opening);
    return css.slice(start, css.indexOf('}', start));
  };
  for (const [type, [token, ios, android]] of Object.entries(scale)) {
    const rule = block(types, `.text__root--type-${type} {`);
    assert.ok(rule.includes(`font-size: var(--text-${token});`), type);
    assert.ok(rule.includes(`line-height: var(--text-${token}--line-height);`), type);
    for (const [platform, [size, line]] of Object.entries({ ios, android })) {
      const values = block(variables, `@media ${platform} {`);
      assert.ok(values.includes(`--text-${token}: ${size}px;`), `${platform} ${type}`);
      assert.ok(
        values.includes(`--text-${token}--line-height: calc(${line} / ${size});`),
        `${platform} ${type}`
      );
    }
  }
});

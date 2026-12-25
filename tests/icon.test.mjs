import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { createIcon, Icon, iconNames } from '@nh-kng/react-native-heroui/icon';
import { Icon as DirectExport } from '../build/web/components/icon/index.web.js';
import { resolveIconSize } from '../build/native/components/icon/icon-size.js';
import { generateIcons } from '../scripts/generate-icons.mjs';

const render = (component, props) => renderToStaticMarkup(createElement(component, props));

test('the subpath exposes the web icon without native imports', () => {
  assert.equal(Icon, DirectExport);
  assert.ok(iconNames.includes('magnifier'));
});

test('the default pack matches the pinned Gravity UI sources', async () => {
  const path = new URL('../src/components/icon/gravity-icons.ts', import.meta.url);
  assert.equal(await readFile(path, 'utf8'), generateIcons());
});

test('size steps resolve to pixels and numbers pass through', () => {
  assert.deepEqual(
    ['xs', 'sm', 'md', 'lg', 'xl', undefined, 18].map((size) => resolveIconSize(size)),
    [12, 14, 16, 20, 24, 16, 18]
  );
});

test('web icons are decorative and inherit color until told otherwise', () => {
  const plain = render(Icon, { name: 'check' });
  assert.match(plain, /aria-hidden="true"/);
  assert.match(plain, /fill="currentColor"/);
  // Without a size, a parent such as Button keeps control through its stylesheet.
  assert.doesNotMatch(plain, /style="[^"]*width/);
  const labelled = render(Icon, {
    name: 'check',
    size: 'lg',
    color: 'red',
    accessibilityLabel: 'Done',
  });
  assert.match(labelled, /role="img" aria-label="Done"/);
  assert.doesNotMatch(labelled, /aria-hidden/);
  assert.match(labelled, /style="color:red;width:20px;height:20px"/);
});

test('createIcon passes resolved values and pack props to the wrapped icon', () => {
  const received = [];
  const Pack = (props) => {
    received.push(props);
    return null;
  };
  const markup = render(createIcon(Pack), { name: 'home', size: 'xl', className: 'text-danger' });
  assert.deepEqual(received.pop(), { name: 'home', size: 24, color: 'currentColor' });
  assert.match(markup, /icon--sized text-danger/);
  assert.match(markup, /--icon-size:24px/);
  render(createIcon(Pack, { mapProps: ({ size, color }) => ({ width: size, fill: color }) }), {});
  assert.deepEqual(received.pop(), { width: 16, fill: 'currentColor' });
});

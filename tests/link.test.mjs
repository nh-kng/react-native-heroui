import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { Link } from '@nh-kng/react-native-heroui/link';
import { Link as DirectExport } from '../build/web/components/link/index.web.js';
import { LinkButton } from '@nh-kng/react-native-heroui/link-button';
import { isInAppHref, navigateLink } from '../build/native/components/link/link-navigation.js';

function recorder() {
  const calls = [];
  return { calls, fn: (...args) => calls.push(args) };
}

test('the subpath exposes the link compound API', () => {
  assert.equal(Link, DirectExport);
  assert.equal(Link.Root, Link);
  assert.equal(LinkButton.Root, LinkButton);
  for (const part of ['Label', 'Icon']) {
    assert.ok(Link[part]);
    assert.ok(LinkButton[part]);
  }
});

test('disabled links neither navigate nor call handlers', async () => {
  const navigate = recorder();
  const open = recorder();
  await navigateLink('/a', { isDisabled: true, onNavigate: navigate.fn }, async (url) => open.fn(url), () => assert.fail());
  await navigateLink('/a', { isDisabled: true }, async (url) => open.fn(url), () => assert.fail());
  assert.equal(navigate.calls.length, 0);
  assert.equal(open.calls.length, 0);
});

test('onNavigate replaces opening the URL and receives the original href', async () => {
  const navigate = recorder();
  const open = recorder();
  await navigateLink('/settings?tab=a', { onNavigate: navigate.fn }, async (url) => open.fn(url), () => assert.fail());
  assert.deepEqual(navigate.calls, [['/settings?tab=a']]);
  assert.equal(open.calls.length, 0);
});

test('in-app destinations exclude schemes and hosts', () => {
  for (const href of ['/a', '../a', 'a?b=c:d', '#part', '?q=1']) assert.equal(isInAppHref(href), true, href);
  for (const href of ['https://heroui.com', '//heroui.com', 'mailto:a@b.co', 'myapp://a']) assert.equal(isInAppHref(href), false, href);
});

test('the app handler takes in-app paths, leaves external URLs, and yields to onNavigate', async () => {
  const navigate = recorder();
  const onNavigate = recorder();
  const open = recorder();
  const openURL = async (url) => open.fn(url);
  await navigateLink('/a', { navigate: navigate.fn }, openURL, () => assert.fail());
  await navigateLink('https://heroui.com', { navigate: navigate.fn }, openURL, () => assert.fail());
  await navigateLink('/b', { navigate: navigate.fn, onNavigate: onNavigate.fn }, openURL, () => assert.fail());
  assert.deepEqual(navigate.calls, [['/a']]);
  assert.deepEqual(open.calls, [['https://heroui.com']]);
  assert.deepEqual(onNavigate.calls, [['/b']]);
});

test('a throwing onNavigate surfaces synchronously instead of rejecting', () => {
  const failure = new Error('router');
  assert.throws(() => navigateLink('/a', { onNavigate: () => { throw failure; } }, async () => undefined, () => undefined), failure);
});

test('without onNavigate the href is opened once', async () => {
  const open = recorder();
  await navigateLink('https://heroui.com', {}, async (url) => open.fn(url), () => assert.fail());
  assert.deepEqual(open.calls, [['https://heroui.com']]);
});

test('rejected and throwing URL opens reach onNavigationError with the original failure', async () => {
  const failure = new Error('unsupported');
  for (const openURL of [() => Promise.reject(failure), () => { throw failure; }]) {
    const handled = recorder();
    await navigateLink('bad:url', { onNavigationError: handled.fn }, openURL, () => assert.fail());
    assert.deepEqual(handled.calls, [[failure]]);
  }
});

test('unhandled URL failures go to the fallback reporter instead of rejecting', async () => {
  const failure = new Error('unsupported');
  const reported = recorder();
  await assert.doesNotReject(navigateLink('bad:url', {}, () => Promise.reject(failure), reported.fn));
  assert.deepEqual(reported.calls, [[failure]]);
});

test('platform options are spread before adapter-owned link props', async () => {
  for (const [file, options, owned] of [
    ['link-root.web.tsx', '...webProps', ['    href,\n    isDisabled,', "'aria-label': accessibilityLabel"]],
    ['link.native.tsx', '{...nativeProps}', ['isDisabled={isDisabled}', 'accessibilityRole="link"', 'onPress={']],
  ]) {
    const source = await readFile(new URL(`../src/components/link/${file}`, import.meta.url), 'utf8');
    for (const prop of owned) assert.ok(source.indexOf(options) < source.indexOf(prop), `${file}: ${prop}`);
  }
});

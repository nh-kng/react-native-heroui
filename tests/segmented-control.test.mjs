import assert from 'node:assert/strict';
import test from 'node:test';

import { SegmentedControl } from '@nh-kng/react-native-heroui/segmented-control';
import { SegmentedControl as DirectExport } from '../build/web/components/segmented-control/index.web.js';
import {
  changedSegment, offsetSegmentBounds, sameSegmentBounds, segmentBounds, segmentIndicatorX, segmentKeys,
} from '../build/web/components/segmented-control/segmented-control-state.js';

test('the subpath exposes the complete segmented control compound API', () => {
  assert.equal(SegmentedControl, DirectExport);
  assert.equal(SegmentedControl.Root, SegmentedControl);
  for (const part of ['List', 'Item', 'Label']) assert.ok(SegmentedControl[part]);
});

test('a string value maps to exactly one tag key without changing its identity', () => {
  for (const value of ['system', 'analytics', '0', '']) {
    assert.deepEqual([...segmentKeys(value)], [value]);
  }
  const first = segmentKeys('system');
  first.clear();
  assert.deepEqual([...segmentKeys('system')], ['system']);
});

test('only a different single string selection produces a value change', () => {
  assert.equal(changedSegment('light', new Set(['dark'])), 'dark');
  assert.equal(changedSegment('light', new Set()), undefined);
  assert.equal(changedSegment('light', new Set(['light'])), undefined);
  assert.equal(changedSegment('light', new Set(['dark', 'system'])), undefined);
  assert.equal(changedSegment('light', new Set([1])), undefined);
});

test('indicator bounds are relative to the track and retain fractional layout measurements', () => {
  const track = { x: 20, y: 40, width: 320, height: 40 };
  assert.deepEqual(segmentBounds({ x: 114.5, y: 44, width: 96.25, height: 32 }, track), {
    x: 94.5, y: 4, width: 96.25, height: 32,
  });
  const rtl = segmentBounds({ x: 24, y: 44, width: 80, height: 32 }, track);
  assert.deepEqual(rtl, { x: 4, y: 4, width: 80, height: 32 });
  const resized = segmentBounds({ x: 134, y: 44, width: 110, height: 32 }, track);
  assert.equal(sameSegmentBounds(rtl, resized), false);
  assert.equal(sameSegmentBounds(rtl, { ...rtl }), true);
  assert.equal(sameSegmentBounds(undefined, undefined), true);
});

test('unmeasured and non-finite segments cannot position a visible indicator', () => {
  const parent = { x: 0, y: 0, width: 200, height: 40 };
  for (const item of [
    { x: 0, y: 0, width: 0, height: 32 },
    { x: 0, y: 0, width: 60, height: -1 },
    { x: NaN, y: 0, width: 60, height: 32 },
    { x: 0, y: Infinity, width: 60, height: 32 },
  ]) assert.equal(segmentBounds(item, parent), undefined);
});

test('Appearance remains a sibling after the scrolling component links', async () => {
  const { readFile } = await import('node:fs/promises');
  const { default: ts } = await import('typescript');
  const parse = async (name) =>
    ts.createSourceFile(
      name,
      await readFile(new URL(`../example/gallery/${name}`, import.meta.url), 'utf8'),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );
  const tags = (root, ast, name) => {
    const found = [];
    const visit = (node) => {
      const tag = ts.isJsxElement(node) ? node.openingElement : node;
      if (
        (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) &&
        tag.tagName.getText(ast) === name
      )
        found.push(node);
      ts.forEachChild(node, visit);
    };
    visit(root);
    return found;
  };
  const component = (ast, name) =>
    ast.statements.find((node) => ts.isFunctionDeclaration(node) && node.name?.text === name);

  const navigation = await parse('navigation.tsx');
  const drawer = component(navigation, 'GalleryDrawer');
  const links = component(navigation, 'Navigation');
  assert.ok(drawer && links);
  assert.equal(tags(links, navigation, 'FlatList').length, 1, 'component links scroll');
  assert.equal(tags(links, navigation, 'AppearanceControl').length, 0);
  const [list, ...otherLists] = tags(drawer, navigation, 'Navigation');
  const [control, ...otherControls] = tags(drawer, navigation, 'AppearanceControl');
  assert.ok(list && control);
  assert.equal(otherLists.length + otherControls.length, 0);
  assert.ok(control.pos >= list.end, 'theme settings follow the scrolling links');

  const appearance = await parse('appearance-control.tsx');
  const controls = tags(appearance, appearance, 'IconSegments');
  assert.equal(controls.length, 1);
  assert.match(controls[0].getText(appearance), /value=\{colorScheme\}/);
  assert.match(controls[0].getText(appearance), /onValueChange=\{onColorSchemeChange\}/);

  const segments = await parse('icon-segments.tsx');
  const segmented = tags(segments, segments, 'SegmentedControl');
  assert.equal(segmented.length, 1);
  assert.match(segmented[0].getText(segments), /value=\{value\}/);
  assert.match(segmented[0].getText(segments), /onValueChange\(match\.value\)/);
});

test('native layout coordinates include the list offset inside the root track', () => {
  const item = { x: 75.5, y: 3, width: 72, height: 36 };
  assert.deepEqual(offsetSegmentBounds(item, { x: 8, y: 4, width: 240, height: 42 }), {
    x: 83.5, y: 7, width: 72, height: 36,
  });
  assert.deepEqual(offsetSegmentBounds({ ...item, x: 3 }, { x: 0, y: 0, width: 240, height: 42 }), {
    x: 3, y: 3, width: 72, height: 36,
  });
  assert.equal(offsetSegmentBounds({ ...item, width: 0 }, { x: 0, y: 0, width: 240, height: 42 }), undefined);
});

test('native app-wide RTL rebases the pill only when the physical left anchor is mirrored', () => {
  const bounds = { x: 114, y: 3, width: 100, height: 36 };
  assert.equal(segmentIndicatorX(bounds, 320, false), 114);
  assert.equal(segmentIndicatorX(bounds, 320, true), -106);
  assert.equal(segmentIndicatorX(bounds, 420, true), -206);
  assert.equal(segmentIndicatorX(bounds, 0, true), 114);
});

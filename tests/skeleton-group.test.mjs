import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { SkeletonGroup } from '@nh-kng/react-native-heroui/skeleton-group';
import { SkeletonGroup as DirectExport } from '../build/web/components/skeleton-group/index.web.js';
import {
  SKELETON_GROUP_ITEM_ERROR, isSkeletonGroupHidden, skeletonGroupItemLoading,
} from '../build/web/components/skeleton-group/skeleton-group-state.js';

test('the subpath exposes the skeleton group compound API', () => {
  assert.equal(SkeletonGroup, DirectExport);
  assert.equal(SkeletonGroup.Root, SkeletonGroup);
  assert.ok(SkeletonGroup.Item);
});

test('only a loaded placeholder-only group is hidden', () => {
  assert.equal(isSkeletonGroupHidden(true, false), false);
  assert.equal(isSkeletonGroupHidden(true, true), false);
  assert.equal(isSkeletonGroupHidden(false, false), false);
  assert.equal(isSkeletonGroupHidden(false, true), true);
});

test('items inherit the nearest group loading state and require a group', () => {
  assert.equal(skeletonGroupItemLoading({ isLoading: true }), true);
  assert.equal(skeletonGroupItemLoading({ isLoading: false }), false);
  assert.throws(() => skeletonGroupItemLoading(null), { message: SKELETON_GROUP_ITEM_ERROR });
});

test('the native adapter maps shared loading props explicitly after platform options', async () => {
  const source = await readFile(new URL('../src/components/skeleton-group/skeleton-group.native.tsx', import.meta.url), 'utf8');
  assert.match(source, /\{\.\.\.nativeProps\}\s+className=\{className\}\s+isLoading=\{isLoading\}\s+isSkeletonOnly=\{isSkeletonOnly\}/);
  const item = source.slice(source.indexOf('function SkeletonGroupItem'), source.indexOf('export const SkeletonGroup'));
  assert.ok(item.includes('N.SkeletonGroup.Item'));
  assert.doesNotMatch(item, /isLoading/);
});

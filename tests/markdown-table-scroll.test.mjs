import assert from 'node:assert/strict';
import test from 'node:test';

import {
  clampTableOffset,
  markdownTableLayoutOffset,
} from '../build/native/components/markdown/markdown-table-scroll.js';

test('offsets clamp to the scrollable range, including bounce and content that fits', () => {
  assert.equal(clampTableOffset(-25, 400), 0);
  assert.equal(clampTableOffset(500, 400), 400);
  assert.equal(clampTableOffset(100, -50), 0);
});

test('native RTL starts at the right edge and preserves position across measured layouts', () => {
  assert.equal(markdownTableLayoutOffset(0, 600, true, null), 600);
  assert.equal(markdownTableLayoutOffset(0, 600, false, null), 0);
  const rtlLayout = { maximum: 600, rtl: true };
  assert.equal(markdownTableLayoutOffset(600, 800, true, rtlLayout), 800);
  assert.equal(markdownTableLayoutOffset(300, 800, true, rtlLayout), 300);
  assert.equal(markdownTableLayoutOffset(300, 600, true, rtlLayout), 300);
  assert.equal(markdownTableLayoutOffset(300, 200, true, rtlLayout), 200);
  assert.equal(
    markdownTableLayoutOffset(300, 600, true, { maximum: 600, rtl: false }),
    600
  );
  assert.equal(
    markdownTableLayoutOffset(300, 800, false, { maximum: 600, rtl: false }),
    300
  );
});

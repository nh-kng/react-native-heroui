import assert from 'node:assert/strict';
import test from 'node:test';

import { isFollowingChatEnd, isNearChatEnd } from '../build/web/components/chat/chat-scroll.js';

test('a late scroll event after content grows keeps following the end', () => {
  // Pinned at 202, then 256px of content arrived before the scroll event ran.
  const isNearEnd = isNearChatEnd(1020, 602, 202);
  assert.equal(isNearEnd, false);
  assert.equal(isFollowingChatEnd(true, isNearEnd, 202, 202), true);
  assert.equal(isFollowingChatEnd(true, isNearEnd, 174, 202), true);
});

test('scrolling up past the threshold stops following until the end is reached again', () => {
  assert.equal(isFollowingChatEnd(true, isNearChatEnd(1020, 602, 300), 418, 300), false);
  assert.equal(isFollowingChatEnd(false, isNearChatEnd(1020, 602, 350), 300, 350), false);
  assert.equal(isFollowingChatEnd(false, isNearChatEnd(1020, 602, 380), 350, 380), true);
});

test('small upward movement near the end keeps following', () => {
  assert.equal(isFollowingChatEnd(true, isNearChatEnd(1020, 602, 390), 418, 390), true);
});

export function isNearChatEnd(contentHeight: number, viewportHeight: number, offset: number) {
  return contentHeight - viewportHeight - offset <= 48;
}

/**
 * Scroll events can arrive after content has already grown past the end threshold.
 * Only moving up counts as leaving the end, so a late event never stops following.
 */
export function isFollowingChatEnd(
  wasFollowing: boolean,
  isNearEnd: boolean,
  previousOffset: number,
  offset: number
) {
  return isNearEnd || (wasFollowing && offset >= previousOffset);
}

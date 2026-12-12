const boundaryTolerance = 1;

export function clampTableOffset(offset: number, maximum: number): number {
  return Math.max(0, Math.min(offset, Math.max(0, maximum)));
}

/** Keeps the reading position across layouts; right-to-left tables start at their right edge. */
export function markdownTableLayoutOffset(
  offset: number,
  maximum: number,
  rtl: boolean,
  previous: { maximum: number; rtl: boolean } | null
) {
  const atReadingStart =
    rtl &&
    (!previous ||
      previous.rtl !== rtl ||
      (previous.maximum !== maximum && offset >= previous.maximum - boundaryTolerance));
  return atReadingStart ? maximum : clampTableOffset(offset, maximum);
}

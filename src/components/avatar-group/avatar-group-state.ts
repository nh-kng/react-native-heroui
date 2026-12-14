/** Limits visible avatars to `max` and reports how many were left out. */
export function visibleAvatars<T>(avatars: readonly T[], max: number | undefined) {
  const visible = max === undefined ? [...avatars] : avatars.slice(0, Math.max(0, max));
  return { visible, remaining: avatars.length - visible.length };
}

export type SelectionMode = 'none' | 'single' | 'multiple';

/** Applies one press to a selection using the web collection rules. */
export function toggleSelection(
  selected: ReadonlySet<string>,
  key: string,
  mode: SelectionMode,
  disallowEmptySelection = false
): ReadonlySet<string> {
  if (mode === 'none') return selected;
  if (selected.has(key)) {
    if (disallowEmptySelection && selected.size === 1) return selected;
    if (mode === 'single') return new Set();
    const next = new Set(selected);
    next.delete(key);
    return next;
  }
  return mode === 'single' ? new Set([key]) : new Set([...selected, key]);
}

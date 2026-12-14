export type TableSelection = 'all' | ReadonlySet<string>;
export type TableSelectionMode = 'none' | 'single' | 'multiple';
export interface TableSortDescriptor {
  column: string;
  direction: 'ascending' | 'descending';
}

export function isRowSelected(selection: TableSelection, key: string) {
  return selection === 'all' || selection.has(key);
}

/** How a select-all control should look for the rows on screen. */
export function selectAllState(selection: TableSelection, rows: readonly string[]) {
  const count = selection === 'all' ? rows.length : rows.filter((key) => selection.has(key)).length;
  const isSelected = rows.length > 0 && count === rows.length;
  return { isSelected, isIndeterminate: count > 0 && !isSelected };
}

/** Toggling a row while everything is selected turns "all" into the remaining keys. */
export function toggleRow(
  selection: TableSelection,
  key: string,
  mode: TableSelectionMode,
  rows: readonly string[],
  disallowEmptySelection = false
): TableSelection {
  if (mode === 'none') return selection;
  const selected = selection === 'all' ? new Set(rows) : selection;
  if (!selected.has(key)) return mode === 'single' ? new Set([key]) : new Set([...selected, key]);
  if (disallowEmptySelection && selected.size === 1) return selection;
  if (mode === 'single') return new Set();
  const next = new Set(selected);
  next.delete(key);
  return next;
}

/** A new column starts ascending; pressing the sorted column reverses it. */
export function nextSort(
  current: TableSortDescriptor | undefined,
  column: string
): TableSortDescriptor {
  const isSameColumn = current?.column === column;
  return {
    column,
    direction: isSameColumn && current.direction === 'ascending' ? 'descending' : 'ascending',
  };
}

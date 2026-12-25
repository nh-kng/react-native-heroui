import {
  Children,
  createContext,
  forwardRef,
  useContext,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';
import { Pressable, ScrollView, View, type LayoutRectangle, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

import {
  isRowSelected,
  nextSort,
  selectAllState,
  toggleRow,
  type TableSelection,
  type TableSelectionMode,
  type TableSortDescriptor,
} from './table-state.js';
import type {
  TableBodyProps,
  TableCellProps,
  TableColumnProps,
  TableContentProps,
  TableFooterProps,
  TableHeaderProps,
  TableProps,
  TableRowProps,
  TableScrollContainerProps,
  TableSelectionCheckboxProps,
} from './table.types.js';
import { Checkbox } from '../../primitives/native/components/checkbox/index.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ScrollViewRef as RNScrollViewRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { useControllableValue } from '../shared/use-controllable-value.js';
import { EASE_OUT, useNativeMotion } from '../shared/use-native-motion.js';

export type * from './table.types.js';
export type TableRootRef = RNViewRef;
export type TableScrollContainerRef = RNScrollViewRef;
export type TableContentRef = RNViewRef;
export type TableHeaderRef = RNViewRef;
export type TableColumnRef = RNViewRef;
export type TableBodyRef = RNViewRef;
export type TableRowRef = RNViewRef;
export type TableCellRef = RNViewRef;
export type TableFooterRef = RNViewRef;

const EMPTY: ReadonlySet<string> = new Set();
const MIN_COLUMN_WIDTH = 96;

interface TableState {
  selectionMode: TableSelectionMode;
  selection: TableSelection;
  disabledKeys?: ReadonlySet<string>;
  rows: readonly string[];
  sortDescriptor?: TableSortDescriptor;
  columnStyles: Readonly<Record<number, ViewStyle>>;
  setColumnStyle: (index: number, style: ViewStyle) => void;
  setRow: (key: string, isPresent: boolean) => void;
  toggle: (key: string) => void;
  toggleAll: () => void;
  sort: (column: string) => void;
  runAction?: (key: string) => void;
}
const VariantContext = createContext<'primary' | 'secondary'>('primary');
const BodyLayoutContext = createContext<{
  setBodyTop: (top: number) => void;
  setContentTop: (top: number) => void;
  setHeaderLayout: (layout: LayoutRectangle) => void;
} | null>(null);
const TableContext = createContext<TableState | null>(null);
/** Position of a column or cell, which native layout needs to line the two up. */
const IndexContext = createContext<{ index: number; count: number } | null>(null);
const RowContext = createContext<{ key: string; isDisabled: boolean } | null>(null);

function useTable() {
  const table = useContext(TableContext);
  if (!table) throw new Error('Table parts must be used within Table.Content');
  return table;
}

function useCellIndex() {
  const position = useContext(IndexContext);
  if (!position) throw new Error('Table columns and cells must be direct children of a row');
  return position;
}

function withIndexes(children: ReactNode) {
  const items = Children.toArray(children);
  return items.map((child, index) => (
    <IndexContext key={index} value={{ index, count: items.length }}>
      {child}
    </IndexContext>
  ));
}

const TableRoot = forwardRef<TableRootRef, TableProps>(function Table(
  { children, className, variant = 'primary', nativeProps },
  ref
) {
  return (
    <VariantContext value={variant}>
      <View
        {...nativeProps}
        ref={ref}
        className={cn(
          'w-full overflow-hidden',
          variant === 'primary' &&
            'rounded-[min(32px,calc(var(--radius)*2.5))] bg-surface-secondary px-1 pb-1',
          className
        )}>
        {children}
      </View>
    </VariantContext>
  );
});

const TableScrollContainer = forwardRef<TableScrollContainerRef, TableScrollContainerProps>(
  function TableScrollContainer({ children, className, nativeProps }, ref) {
    const variant = useContext(VariantContext);
    const [bodyTop, setBodyTop] = useState<number | null>(null);
    const [contentTop, setContentTop] = useState(0);
    const [viewport, setViewport] = useState<LayoutRectangle | null>(null);
    const [headerLayout, setHeaderLayout] = useState<LayoutRectangle | null>(null);
    const cornerColor = useThemeColor('surface-secondary');
    return (
      <BodyLayoutContext value={{ setBodyTop, setContentTop, setHeaderLayout }}>
        <View>
          {variant === 'secondary' && headerLayout !== null && viewport !== null && (
            <View
              pointerEvents="none"
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="absolute rounded-[min(32px,var(--radius-2xl))] bg-surface-secondary"
              style={{
                left: viewport.x,
                width: viewport.width,
                top: viewport.y + contentTop + headerLayout.y,
                height: headerLayout.height,
              }}
            />
          )}
          <ScrollView
            {...nativeProps}
            ref={ref}
            horizontal
            onLayout={(event) => {
              setViewport(event.nativeEvent.layout);
              nativeProps?.onLayout?.(event);
            }}
            className={cn(
              variant === 'primary' &&
                'overflow-hidden rounded-[max(0px,calc(min(32px,var(--radius)*2.5)_-_var(--spacing)))]',
              className
            )}
            contentContainerStyle={[{ flexGrow: 1 }, nativeProps?.contentContainerStyle]}>
            {children}
          </ScrollView>
          {variant === 'primary' && bodyTop !== null && viewport !== null && (
            <View
              pointerEvents="none"
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="absolute flex-row justify-between"
              style={{
                left: viewport.x,
                width: viewport.width,
                top: viewport.y + contentTop + bodyTop,
              }}>
              <View className="size-[max(0px,calc(min(32px,var(--radius)*2.5)_-_var(--spacing)))]">
                <Svg width="100%" height="100%" viewBox="0 0 1 1">
                  <Path d="M0 0H1A1 1 0 0 0 0 1Z" fill={cornerColor} />
                </Svg>
              </View>
              <View className="size-[max(0px,calc(min(32px,var(--radius)*2.5)_-_var(--spacing)))]">
                <Svg width="100%" height="100%" viewBox="0 0 1 1">
                  <Path d="M0 0H1V1A1 1 0 0 0 0 0Z" fill={cornerColor} />
                </Svg>
              </View>
            </View>
          )}
        </View>
      </BodyLayoutContext>
    );
  }
);

const TableContent = forwardRef<TableContentRef, TableContentProps>(function TableContent(
  {
    children,
    className,
    selectionMode = 'none',
    selectedKeys,
    defaultSelectedKeys = EMPTY,
    onSelectionChange,
    disallowEmptySelection,
    disabledKeys,
    sortDescriptor,
    onSortChange,
    onRowAction,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const [selection, setSelection] = useControllableValue<TableSelection>(
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange
  );
  const layout = useContext(BodyLayoutContext);
  const [columnStyles, setColumnStyles] = useState<Readonly<Record<number, ViewStyle>>>({});
  const [rows, setRows] = useState<readonly string[]>([]);
  const [setColumnStyle] = useState(
    () => (index: number, style: ViewStyle) =>
      setColumnStyles((current) => ({ ...current, [index]: style }))
  );
  const [setRow] = useState(
    () => (key: string, isPresent: boolean) =>
      setRows((current) => [...current.filter((row) => row !== key), ...(isPresent ? [key] : [])])
  );
  const state: TableState = {
    selectionMode,
    selection,
    disabledKeys,
    rows,
    sortDescriptor,
    columnStyles,
    setColumnStyle,
    setRow,
    toggle: (key) => {
      const next = toggleRow(selection, key, selectionMode, rows, disallowEmptySelection);
      if (next !== selection) setSelection(next);
    },
    toggleAll: () => {
      const { isSelected } = selectAllState(selection, rows);
      if (!isSelected) setSelection('all');
      else if (!disallowEmptySelection) setSelection(EMPTY);
    },
    sort: (column) => onSortChange?.(nextSort(sortDescriptor, column)),
    runAction: onRowAction,
  };
  return (
    <TableContext value={state}>
      <View
        {...nativeProps}
        ref={ref}
        role="table"
        accessibilityLabel={accessibilityLabel}
        onLayout={(event) => {
          layout?.setContentTop(event.nativeEvent.layout.y);
          nativeProps?.onLayout?.(event);
        }}
        className={cn('grow', className)}>
        {children}
      </View>
    </TableContext>
  );
});

const TableHeader = forwardRef<TableHeaderRef, TableHeaderProps>(function TableHeader(
  { children, className, nativeProps },
  ref
) {
  const variant = useContext(VariantContext);
  const layout = useContext(BodyLayoutContext);
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="row"
      onLayout={(event) => {
        layout?.setHeaderLayout(event.nativeEvent.layout);
        nativeProps?.onLayout?.(event);
      }}
      className={cn(
        'flex-row',
        (variant === 'primary' || !layout) && 'bg-surface-secondary',
        variant === 'secondary' && !layout && 'rounded-2xl',
        className
      )}>
      {withIndexes(children)}
    </View>
  );
});

function SortIndicator({ direction }: { direction: TableSortDescriptor['direction'] }) {
  const color = useThemeColor('muted');
  const hasMotion = useNativeMotion();
  const turn = direction === 'descending' ? 180 : 0;
  const style = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: hasMotion
          ? withTiming(`${turn}deg`, { duration: 150, easing: EASE_OUT })
          : `${turn}deg`,
      },
    ],
  }));
  return (
    <Animated.View style={style}>
      <Svg width={12} height={12} viewBox="0 0 16 16" fill="none">
        <Path
          d="M3.5 10L8 5.5L12.5 10"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}

const TableColumn = forwardRef<TableColumnRef, TableColumnProps>(function TableColumn(
  {
    id,
    children,
    className,
    allowsSorting = false,
    width,
    minWidth = MIN_COLUMN_WIDTH,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const { sortDescriptor, setColumnStyle, sort } = useTable();
  const { index, count } = useCellIndex();
  useLayoutEffect(() => {
    setColumnStyle(index, width === undefined ? { flexGrow: 1, width: minWidth } : { width });
  }, [index, minWidth, setColumnStyle, width]);
  const { columnStyles } = useTable();
  const direction = sortDescriptor?.column === id ? sortDescriptor.direction : undefined;
  return (
    <Pressable
      {...nativeProps}
      ref={ref}
      role="columnheader"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={allowsSorting ? 'Sorts the table by this column' : undefined}
      accessibilityValue={direction && { text: direction }}
      disabled={!allowsSorting}
      onPress={() => sort(id)}
      className={cn('flex-row items-center justify-between px-4 py-2.5', className)}
      style={columnStyles[index]}>
      {wrapNativeText(children, 'shrink text-start text-xs font-medium text-muted')}
      {allowsSorting && direction && <SortIndicator direction={direction} />}
      {index < count - 1 && (
        <View pointerEvents="none" className="absolute inset-y-0 end-0 justify-center">
          <View className="h-4 w-px rounded-sm bg-separator" />
        </View>
      )}
    </Pressable>
  );
});

const TableBody = forwardRef<TableBodyRef, TableBodyProps>(function TableBody(
  { children, className, emptyState, nativeProps },
  ref
) {
  const variant = useContext(VariantContext);
  const layout = useContext(BodyLayoutContext);
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="rowgroup"
      onLayout={(event) => {
        layout?.setBodyTop(event.nativeEvent.layout.y);
        nativeProps?.onLayout?.(event);
      }}
      className={className}>
      {Children.count(children) === 0 && emptyState !== undefined ? (
        <View className={cn('items-center px-4 py-3', variant === 'primary' && 'bg-surface')}>
          {wrapNativeText(emptyState, 'text-sm text-muted')}
        </View>
      ) : (
        children
      )}
    </View>
  );
});

const TableRow = forwardRef<TableRowRef, TableRowProps>(function TableRow(
  { id, children, className, isDisabled, textValue, onAction, nativeProps },
  ref
) {
  const table = useTable();
  const { setRow } = table;
  useLayoutEffect(() => {
    setRow(id, true);
    return () => setRow(id, false);
  }, [id, setRow]);
  const disabled = isDisabled || (table.disabledKeys?.has(id) ?? false);
  const isSelected = isRowSelected(table.selection, id);
  const isSelectable = table.selectionMode !== 'none';
  const hasAction = onAction !== undefined || table.runAction !== undefined;
  return (
    <RowContext value={{ key: id, isDisabled: disabled }}>
      <Pressable
        {...nativeProps}
        ref={ref}
        role="row"
        // A row that only holds content leaves its cells individually readable.
        accessible={isSelectable || hasAction}
        accessibilityLabel={textValue}
        accessibilityState={{ disabled, selected: isSelectable ? isSelected : undefined }}
        disabled={disabled || (!isSelectable && !hasAction)}
        onPress={() => {
          if (hasAction) {
            onAction?.();
            table.runAction?.(id);
          } else {
            table.toggle(id);
          }
        }}
        onLongPress={isSelectable && hasAction ? () => table.toggle(id) : undefined}
        className={cn(
          'flex-row items-stretch active:bg-default/50',
          isSelected && isSelectable && 'bg-default/40',
          disabled && 'opacity-disabled',
          className
        )}>
        {withIndexes(children)}
      </Pressable>
    </RowContext>
  );
});

const TableCell = forwardRef<TableCellRef, TableCellProps>(function TableCell(
  { children, className, nativeProps },
  ref
) {
  const variant = useContext(VariantContext);
  const { columnStyles } = useTable();
  const { index } = useCellIndex();
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="cell"
      className={cn(
        'justify-center border-b border-separator-tertiary/50 px-4 py-3',
        variant === 'primary' && 'bg-surface',
        className
      )}
      style={[columnStyles[index], nativeProps?.style]}>
      {wrapNativeText(children, 'text-start text-sm text-foreground')}
    </View>
  );
});

const TableFooter = forwardRef<TableFooterRef, TableFooterProps>(function TableFooter(
  { children, className, nativeProps },
  ref
) {
  return (
    <View {...nativeProps} ref={ref} className={cn('flex-row items-center px-4 py-2.5', className)}>
      {wrapNativeText(children, 'text-sm text-foreground')}
    </View>
  );
});

function TableSelectionCheckbox({ className, accessibilityLabel }: TableSelectionCheckboxProps) {
  const table = useTable();
  const row = useContext(RowContext);
  const all = selectAllState(table.selection, table.rows);
  // Single selection has no select-all, as on web.
  if (!row && table.selectionMode !== 'multiple') return null;
  const isSelected = row ? isRowSelected(table.selection, row.key) : all.isSelected;
  return (
    <Checkbox
      className={className}
      accessibilityLabel={accessibilityLabel ?? (row ? 'Select row' : 'Select all')}
      isSelected={isSelected || (!row && all.isIndeterminate)}
      isDisabled={row?.isDisabled}
      onSelectedChange={() => (row ? table.toggle(row.key) : table.toggleAll())}>
      {!row && all.isIndeterminate ? (
        <Checkbox.Indicator>
          <MixedIcon />
        </Checkbox.Indicator>
      ) : undefined}
    </Checkbox>
  );
}

function MixedIcon() {
  const color = useThemeColor('accent-foreground');
  return (
    <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
      <Path d="M2.5 6h7" stroke={color} strokeWidth={1.75} strokeLinecap="round" />
    </Svg>
  );
}

export const Table = Object.assign(TableRoot, {
  Root: TableRoot,
  ScrollContainer: TableScrollContainer,
  Content: TableContent,
  Header: TableHeader,
  Column: TableColumn,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  Footer: TableFooter,
  SelectionCheckbox: TableSelectionCheckbox,
});

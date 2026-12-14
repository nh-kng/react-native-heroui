import { forwardRef, useLayoutEffect, useRef, type ComponentRef } from 'react';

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
import { Checkbox } from '../../primitives/web/components/checkbox/index.js';
import * as W from '../../primitives/web/components/table/index.js';
import { assignRef } from '../shared/assign-ref.js';

export type * from './table.types.js';

export type TableRootRef = HTMLDivElement;
const TableRoot = forwardRef<TableRootRef, TableProps>(function Table(
  { children, className, variant, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table {...webProps} ref={ref} className={className} variant={variant}>
      {children}
    </W.Table>
  );
});

export type TableScrollContainerRef = HTMLDivElement;
const TableScrollContainer = forwardRef<TableScrollContainerRef, TableScrollContainerProps>(
  function TableScrollContainer({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => {
      const node = scrollRef.current;
      if (!node) return;
      const measure = () => {
        const header = node.querySelector('[data-slot="table-header"]');
        const viewport = viewportRef.current;
        if (viewport && header) {
          const bounds = header.getBoundingClientRect();
          const frame = node.getBoundingClientRect();
          const wrapper = viewport.getBoundingClientRect();
          viewport.style.setProperty('--table-header-top', `${bounds.top - wrapper.top}px`);
          viewport.style.setProperty('--table-header-height', `${bounds.height}px`);
          viewport.style.setProperty('--table-scroll-left', `${frame.left - wrapper.left}px`);
          viewport.style.setProperty('--table-scroll-width', `${node.clientWidth}px`);
        } else {
          viewport?.style.setProperty('--table-header-height', '0px');
        }
        const body = node.querySelector('[data-slot="table-body"]');
        if (!body) {
          node.removeAttribute('data-table-body-clip');
          return;
        }
        const top = body.getBoundingClientRect().top - node.getBoundingClientRect().top;
        node.style.setProperty('--table-body-top', `${Math.max(0, top)}px`);
        node.setAttribute('data-table-body-clip', '');
      };
      const resize = new ResizeObserver(measure);
      const observe = () => {
        resize.disconnect();
        resize.observe(node);
        for (const part of node.querySelectorAll(
          '[data-slot="table-content"], [data-slot="table-header"], [data-slot="table-body"]'
        )) resize.observe(part);
        measure();
      };
      const mutations = new MutationObserver(observe);
      mutations.observe(node, { childList: true, subtree: true });
      node.addEventListener('scroll', measure, { passive: true });
      observe();
      return () => {
        resize.disconnect();
        mutations.disconnect();
        node.removeEventListener('scroll', measure);
      };
    }, []);
    return (
      <div ref={viewportRef} className="table__viewport">
        <div aria-hidden="true" className="table__header-background" />
        <W.Table.ScrollContainer
          {...webProps}
          ref={(node: HTMLDivElement | null) => {
            scrollRef.current = node;
            return assignRef(ref, node);
          }}
          className={className}>
          {children}
        </W.Table.ScrollContainer>
      </div>
    );
  }
);

export type TableContentRef = ComponentRef<typeof W.Table.Content>;
const TableContent = forwardRef<TableContentRef, TableContentProps>(function TableContent(
  {
    children,
    className,
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    disallowEmptySelection,
    disabledKeys,
    sortDescriptor,
    onSortChange,
    onRowAction,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.Table.Content
      {...webProps}
      ref={ref}
      className={className}
      aria-label={accessibilityLabel}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      disallowEmptySelection={disallowEmptySelection}
      disabledKeys={disabledKeys}
      sortDescriptor={sortDescriptor}
      onSortChange={({ column, direction }) =>
        onSortChange?.({ column: String(column), direction })
      }
      onRowAction={onRowAction && ((key) => onRowAction(String(key)))}
      onSelectionChange={(keys) =>
        onSelectionChange?.(keys === 'all' ? 'all' : new Set(Array.from(keys, String)))
      }>
      {children}
    </W.Table.Content>
  );
});

export type TableHeaderRef = ComponentRef<typeof W.Table.Header>;
const TableHeader = forwardRef<TableHeaderRef, TableHeaderProps>(function TableHeader(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table.Header {...webProps} ref={ref} className={className}>
      {children}
    </W.Table.Header>
  );
});

export type TableColumnRef = ComponentRef<typeof W.Table.Column>;
const TableColumn = forwardRef<TableColumnRef, TableColumnProps>(function TableColumn(
  {
    id,
    children,
    className,
    allowsSorting,
    isRowHeader,
    width,
    minWidth,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const size = { width, minWidth: minWidth ?? width };
  const style = webProps?.style;
  return (
    <W.Table.Column
      {...webProps}
      ref={ref}
      id={id}
      className={className}
      allowsSorting={allowsSorting}
      isRowHeader={isRowHeader}
      aria-label={accessibilityLabel}
      style={
        typeof style === 'function'
          ? (values) => ({ ...size, ...style(values) })
          : { ...size, ...style }
      }>
      {allowsSorting
        ? ({ sortDirection }) => (
            <W.Table.SortableColumnHeader sortDirection={sortDirection}>
              {children}
            </W.Table.SortableColumnHeader>
          )
        : children}
    </W.Table.Column>
  );
});

export type TableBodyRef = ComponentRef<typeof W.Table.Body>;
const TableBody = forwardRef<TableBodyRef, TableBodyProps>(function TableBody(
  { children, className, emptyState, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table.Body
      {...webProps}
      ref={ref}
      className={className}
      renderEmptyState={emptyState === undefined ? undefined : () => emptyState}>
      {children}
    </W.Table.Body>
  );
});

export type TableRowRef = ComponentRef<typeof W.Table.Row>;
const TableRow = forwardRef<TableRowRef, TableRowProps>(function TableRow(
  { id, children, className, isDisabled, textValue, onAction, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table.Row
      {...webProps}
      ref={ref}
      id={id}
      className={className}
      isDisabled={isDisabled}
      textValue={textValue}
      onAction={onAction}>
      {children}
    </W.Table.Row>
  );
});

export type TableCellRef = ComponentRef<typeof W.Table.Cell>;
const TableCell = forwardRef<TableCellRef, TableCellProps>(function TableCell(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table.Cell {...webProps} ref={ref} className={className}>
      {children}
    </W.Table.Cell>
  );
});

export type TableFooterRef = HTMLDivElement;
const TableFooter = forwardRef<TableFooterRef, TableFooterProps>(function TableFooter(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  return (
    <W.Table.Footer {...webProps} ref={ref} className={className}>
      {children}
    </W.Table.Footer>
  );
});

/** React Aria connects this slot to the row or to select-all and supplies its state. */
function TableSelectionCheckbox({ className, accessibilityLabel }: TableSelectionCheckboxProps) {
  return (
    <Checkbox slot="selection" className={className} aria-label={accessibilityLabel}>
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
      </Checkbox.Content>
    </Checkbox>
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

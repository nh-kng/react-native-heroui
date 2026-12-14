import type { ComponentProps, ReactNode } from 'react';
import type { ScrollViewProps } from 'react-native';

import type { TableSelection, TableSelectionMode, TableSortDescriptor } from './table-state.js';
import type * as W from '../../primitives/web/components/table/index.js';
import type { PlatformOptions, PressableOptions, ViewOptions } from '../shared/platform-options.js';

export type { TableSelection, TableSelectionMode, TableSortDescriptor } from './table-state.js';

type ContentProps =
  | 'selectionMode'
  | 'selectedKeys'
  | 'defaultSelectedKeys'
  | 'onSelectionChange'
  | 'disallowEmptySelection'
  | 'disabledKeys'
  | 'sortDescriptor'
  | 'onSortChange'
  | 'onRowAction'
  | 'aria-label';

export interface TableProps {
  children?: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface TableScrollContainerProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: PlatformOptions<ScrollViewProps, 'horizontal'>;
}

export interface TableContentProps {
  /** One Header followed by one Body. */
  children?: ReactNode;
  className?: string;
  selectionMode?: TableSelectionMode;
  /** Row ids, or 'all' after the select-all checkbox is used. */
  selectedKeys?: TableSelection;
  defaultSelectedKeys?: TableSelection;
  onSelectionChange?: (keys: TableSelection) => void;
  disallowEmptySelection?: boolean;
  disabledKeys?: ReadonlySet<string>;
  /** Sorting is controlled: reorder the rows when onSortChange runs. */
  sortDescriptor?: TableSortDescriptor;
  onSortChange?: (descriptor: TableSortDescriptor) => void;
  onRowAction?: (key: string) => void;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Table.Content>, ContentProps>;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label' | 'role'>;
}

export interface TableHeaderProps {
  /** Column elements. */
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Table.Header<object>>,
    'columns' | 'dependencies'
  >;
  nativeProps?: ViewOptions;
}

export interface TableColumnProps {
  id: string;
  children?: ReactNode;
  className?: string;
  allowsSorting?: boolean;
  /** Names each row for assistive technology. Set it on at least one column. */
  isRowHeader?: boolean;
  /** Fixed width in pixels. Other columns share the remaining space. */
  width?: number;
  /** Smallest width of a flexible column in pixels. */
  minWidth?: number;
  accessibilityLabel?: string;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Table.Column>,
    'id' | 'allowsSorting' | 'isRowHeader' | 'width' | 'minWidth' | 'aria-label'
  >;
  nativeProps?: PressableOptions<'id' | 'role' | 'accessibilityLabel' | 'accessibilityRole'>;
}

export interface TableBodyProps {
  /** Row elements. */
  children?: ReactNode;
  className?: string;
  /** Shown when there are no rows. */
  emptyState?: ReactNode;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Table.Body<object>>,
    'items' | 'dependencies' | 'renderEmptyState'
  >;
  nativeProps?: ViewOptions;
}

export interface TableRowProps {
  id: string;
  /** Cell elements, one for each column. */
  children?: ReactNode;
  className?: string;
  isDisabled?: boolean;
  textValue?: string;
  onAction?: () => void;
  webProps?: PlatformOptions<
    ComponentProps<typeof W.Table.Row<object>>,
    'id' | 'columns' | 'dependencies' | 'isDisabled' | 'textValue' | 'onAction'
  >;
  nativeProps?: PressableOptions<'id' | 'role' | 'accessibilityLabel' | 'accessibilityRole'>;
}

export interface TableCellProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<typeof W.Table.Cell>>;
  nativeProps?: ViewOptions;
}

export interface TableFooterProps {
  children?: ReactNode;
  className?: string;
  webProps?: PlatformOptions<ComponentProps<'div'>>;
  nativeProps?: ViewOptions;
}

export interface TableSelectionCheckboxProps {
  className?: string;
  /** Defaults to Select all in a column and Select row in a cell. */
  accessibilityLabel?: string;
}

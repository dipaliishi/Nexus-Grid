import type { SortDirection } from './common';
import type { RpaRecord } from '../core/models/Record';

/** Column definition for the data table */
export interface ColumnDefinition<T = RpaRecord> {
  /** Unique key matching a property of the data record */
  key: keyof T & string;
  /** Display label for the column header */
  label: string;
  /** Whether this column is sortable */
  sortable: boolean;
  /** Column width (CSS value) */
  width: string;
  /** Minimum width (CSS value) */
  minWidth?: string;
  /** How to render the cell value */
  format?: 'text' | 'number' | 'percentage' | 'bytes' | 'latency' | 'status' | 'timestamp' | 'region' | 'currency' | 'department';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
}

/** Active sort state */
export interface SortState {
  column: string;
  direction: SortDirection;
}

/** Pagination state */
export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

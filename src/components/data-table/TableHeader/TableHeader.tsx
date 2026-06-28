import { memo, useCallback } from 'react';
import type { ColumnDefinition } from '../../../types/table';
import type { RpaRecord } from '../../../core/models/Record';
import type { SortDirection } from '../../../types/common';
import { useDataContext } from '../../../context/data/DataContext';
import { clsx } from '../../../utils/clsx';
import styles from './TableHeader.module.css';

interface TableHeaderProps {
  columns: ColumnDefinition<RpaRecord>[];
}

function getNextSortDirection(current: SortDirection): SortDirection {
  if (current === 'none') return 'asc';
  if (current === 'asc') return 'desc';
  return 'none';
}

function getSortIndicator(direction: SortDirection): string {
  if (direction === 'asc') return '▲';
  if (direction === 'desc') return '▼';
  return '⇅';
}

/**
 * TableHeader — Sortable headers for the virtual grid.
 * Uses Flexbox/Grid elements instead of HTML tables.
 */
export const TableHeader = memo(function TableHeader({ columns }: TableHeaderProps) {
  const { dataState, setSort } = useDataContext();
  const { sortConfig } = dataState;

  const handleSort = useCallback(
    (column: string) => {
      const currentDirection = sortConfig.column === column ? sortConfig.direction : 'none';
      const nextDirection = getNextSortDirection(currentDirection);
      setSort({ column, direction: nextDirection });
    },
    [sortConfig, setSort]
  );

  return (
    <div className={styles.thead}>
      {columns.map((col) => {
        const isActive = sortConfig.column === col.key && sortConfig.direction !== 'none';
        const direction = sortConfig.column === col.key ? sortConfig.direction : 'none';
        const alignClass = col.align === 'right' ? styles.alignRight : col.align === 'center' ? styles.alignCenter : styles.alignLeft;

        return (
          <div
            key={col.key}
            className={clsx(
              styles.headerCell,
              col.sortable && styles.sortable,
              alignClass
            )}
            style={{ width: col.width, minWidth: col.minWidth }}
            onClick={col.sortable ? () => handleSort(col.key) : undefined}
            aria-sort={isActive ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
          >
            <div className={styles.headerContent}>
              <span>{col.label}</span>
              {col.sortable && (
                <span className={clsx(styles.sortIcon, isActive && styles.sortActive)}>
                  {getSortIndicator(direction)}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
});

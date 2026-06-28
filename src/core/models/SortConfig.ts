import type { SortDirection } from '../../types/common';

/** Sort configuration for a single column */
export interface SortConfig {
  /** Column key to sort by */
  column: string;
  /** Sort direction */
  direction: SortDirection;
}

/** Default sort configuration */
export const DEFAULT_SORT_CONFIG: SortConfig = {
  column: 'timestamp',
  direction: 'desc',
};

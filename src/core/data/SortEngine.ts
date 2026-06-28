import type { RpaRecord } from '../models/Record';
import type { SortConfig } from '../models/SortConfig';
import { createComparator } from '../../utils/comparators';

/**
 * SortEngine — Pure function that sorts records based on configuration.
 * Returns a new sorted array; does not mutate the input.
 */
export function sortRecords(records: RpaRecord[], config: SortConfig): RpaRecord[] {
  if (config.direction === 'none' || !config.column) {
    return records;
  }

  const comparator = createComparator(config.column, config.direction);
  return [...records].sort(comparator);
}

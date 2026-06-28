import type { RpaRecord } from '../core/models/Record';

type CompareFn = (a: RpaRecord, b: RpaRecord) => number;

/** Create a comparator function for a given field */
export function createComparator(column: string, direction: 'asc' | 'desc'): CompareFn {
  const multiplier = direction === 'asc' ? 1 : -1;

  return (a: RpaRecord, b: RpaRecord): number => {
    const aVal = a[column as keyof RpaRecord];
    const bVal = b[column as keyof RpaRecord];

    if (aVal === bVal) return 0;

    // Handle undefined/null
    if (aVal == null) return 1;
    if (bVal == null) return -1;

    // String comparison
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return aVal.localeCompare(bVal) * multiplier;
    }

    // Number comparison
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return (aVal - bVal) * multiplier;
    }

    return 0;
  };
}

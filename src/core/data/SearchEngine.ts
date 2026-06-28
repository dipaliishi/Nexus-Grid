import type { RpaRecord } from '../models/Record';

/** Fields to search across */
const SEARCHABLE_FIELDS: (keyof RpaRecord)[] = [
  'project_name',
  'department',
  'industry',
  'country',
  'automation_type',
  'implementation_partner',
  'project_status',
];

/**
 * SearchEngine — Pure function for full-text search across records.
 * Case-insensitive substring matching across configurable fields.
 */
export function searchRecords(
  records: RpaRecord[],
  searchTerm: string,
  fields: (keyof RpaRecord)[] = SEARCHABLE_FIELDS
): RpaRecord[] {
  const trimmed = searchTerm.trim().toLowerCase();

  if (!trimmed) {
    return records;
  }

  return records.filter((record) => {
    // 1. Check primary fields
    const primaryMatch = fields.some((field) => {
      const value = record[field];
      if (value == null) return false;
      return String(value).toLowerCase().includes(trimmed);
    });
    
    return primaryMatch;
  });
}

import type { RpaRecord } from '../models/Record';
import type { FilterCriteria } from '../models/FilterCriteria';

/**
 * FilterEngine — Pure function that filters records based on criteria.
 * No React dependency, independently memoizable.
 */
export function filterRecords(records: RpaRecord[], criteria: FilterCriteria): RpaRecord[] {
  // Early return if no filters active
  if (
    criteria.status.length === 0 &&
    criteria.department.length === 0 &&
    criteria.country.length === 0 &&
    criteria.industry.length === 0 &&
    criteria.automationType.length === 0 &&
    criteria.aiEnabled.length === 0 &&
    criteria.cloudDeployment.length === 0
  ) {
    return records;
  }

  return records.filter((record) => {
    // AND logic across fields, OR logic within a field
    if (criteria.status.length > 0 && !criteria.status.includes(record.project_status)) {
      return false;
    }
    if (criteria.department.length > 0 && !criteria.department.includes(record.department)) {
      return false;
    }
    if (criteria.country.length > 0 && !criteria.country.includes(record.country)) {
      return false;
    }
    if (criteria.industry.length > 0 && !criteria.industry.includes(record.industry)) {
      return false;
    }
    if (criteria.automationType.length > 0 && !criteria.automationType.includes(record.automation_type)) {
      return false;
    }
    if (criteria.aiEnabled.length > 0 && !criteria.aiEnabled.includes(record.ai_enabled.toString())) {
      return false;
    }
    if (criteria.cloudDeployment.length > 0 && !criteria.cloudDeployment.includes(record.cloud_deployment.toString())) {
      return false;
    }
    return true;
  });
}

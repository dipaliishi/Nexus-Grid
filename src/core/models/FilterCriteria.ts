/**
 * FilterCriteria — Active filters for the RPA Data Grid
 */
export interface FilterCriteria {
  status: string[];
  department: string[];
  country: string[];
  industry: string[];
  automationType: string[];
  aiEnabled: string[];
  cloudDeployment: string[];
}

export function createEmptyFilterCriteria(): FilterCriteria {
  return {
    status: [],
    department: [],
    country: [],
    industry: [],
    automationType: [],
    aiEnabled: [],
    cloudDeployment: [],
  };
}

export function hasActiveFilters(filters: FilterCriteria): boolean {
  return Object.values(filters).some((arr) => arr.length > 0);
}

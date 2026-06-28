/**
 * KpiMetrics — Aggregated metrics for the RPA Dashboard
 */
export interface KpiMetrics {
  totalProjects: number;
  totalSavings: number;
  avgRoi: number;
  activeProjects: number;
  completedProjects: number;
  aiAdoptionRate: number;
  cloudAdoptionRate: number;
  totalRobots: number;
  totalHoursSaved: number;
}

export function createEmptyKpiMetrics(): KpiMetrics {
  return {
    totalProjects: 0,
    totalSavings: 0,
    avgRoi: 0,
    activeProjects: 0,
    completedProjects: 0,
    aiAdoptionRate: 0,
    cloudAdoptionRate: 0,
    totalRobots: 0,
    totalHoursSaved: 0,
  };
}

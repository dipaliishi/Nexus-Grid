import type { RpaRecord } from '../models/Record';
import type { KpiMetrics } from '../models/KpiMetrics';
import { createEmptyKpiMetrics } from '../models/KpiMetrics';

/**
 * KpiCalculator — Pure function that derives aggregate KPI metrics from records.
 * Performs a single pass over the data for efficiency.
 */
export function calculateKpis(records: RpaRecord[]): KpiMetrics {
  if (records.length === 0) {
    return createEmptyKpiMetrics();
  }

  let totalSavings = 0;
  let totalRoi = 0;
  let activeProjects = 0;
  let completedProjects = 0;
  let aiCount = 0;
  let cloudCount = 0;
  let totalRobots = 0;
  let totalHoursSaved = 0;

  const count = records.length;

  for (let i = 0; i < count; i++) {
    const r = records[i];

    const status = (r.project_status || '').toLowerCase();
    if (status === 'active' || status === 'running') activeProjects++;
    else if (status === 'completed' || status === 'success') completedProjects++;

    totalSavings += r.annual_savings_usd || 0;
    totalRoi += r.roi_percent || 0;
    totalRobots += r.robots_deployed || 0;
    totalHoursSaved += r.employee_hours_saved || 0;

    if ((r.ai_enabled || '').toLowerCase() === 'yes') aiCount++;
    if ((r.cloud_deployment || '').toLowerCase() === 'yes') cloudCount++;
  }

  return {
    totalProjects: count,
    totalSavings,
    avgRoi: count > 0 ? totalRoi / count : 0,
    activeProjects,
    completedProjects,
    aiAdoptionRate: count > 0 ? (aiCount / count) * 100 : 0,
    cloudAdoptionRate: count > 0 ? (cloudCount / count) * 100 : 0,
    totalRobots,
    totalHoursSaved,
  };
}

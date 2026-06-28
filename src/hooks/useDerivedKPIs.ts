import { useMemo } from 'react';
import { useAllStreamRecords } from '../context/stream/StreamContext';
import { calculateKpis } from '../core/data/KpiCalculator';
import type { KpiMetrics } from '../core/models/KpiMetrics';

/**
 * Custom hook to derive KPI metrics directly from StreamContext.
 * This uses the master dataset to compute across all records.
 */
export function useDerivedKPIs(): KpiMetrics {
  const records = useAllStreamRecords();

  return useMemo(
    () => calculateKpis(records),
    [records]
  );
}

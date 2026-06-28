import type { ColumnDefinition } from '../types/table';
import type { RpaRecord } from '../core/models/Record';

export const TABLE_COLUMNS: ColumnDefinition<RpaRecord>[] = [
  { key: 'project_status', label: 'Status', format: 'status', width: '120px', sortable: true },
  { key: 'project_name', label: 'Project Name', width: '220px', sortable: true },
  { key: 'automation_type', label: 'Type', width: '180px', sortable: true },
  { key: 'department', label: 'Department', format: 'department', width: '140px', sortable: true },
  { key: 'roi_percent', label: 'ROI %', format: 'percentage', width: '120px', align: 'right', sortable: true },
  { key: 'employee_hours_saved', label: 'Hours Saved', format: 'number', width: '120px', align: 'right', sortable: true },
  { key: 'robots_deployed', label: 'Robots', format: 'number', width: '100px', align: 'right', sortable: true },
  { key: 'annual_savings_usd', label: 'Savings', format: 'currency', width: '140px', align: 'right', sortable: true },
  { key: 'ai_enabled', label: 'AI Enabled', width: '100px', align: 'center', sortable: true },
  { key: 'lastUpdated', label: 'Last Update', format: 'timestamp', width: '120px', align: 'right', sortable: true }
];

export const DEFAULT_PAGE_SIZE = 50;
export const PAGE_SIZE_OPTIONS = [25, 50, 100, 200];

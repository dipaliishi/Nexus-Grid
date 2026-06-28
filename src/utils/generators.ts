import type { RecordId, ExecutionStatus, Department } from '../types/common';
import { v4 as uuidv4 } from 'uuid';

export const DEPARTMENTS: Department[] = ['Finance', 'HR', 'IT', 'Operations', 'Legal'];

export const ROBOT_NAMES = [
  'Invoice_Processor_Bot',
  'Payroll_Sync_Worker',
  'Onboarding_Provisioner',
  'Compliance_Checker_01',
  'Helpdesk_Triage_AI',
  'Data_Entry_Crawler',
  'Report_Generator_Cron',
  'Vendor_Reconciliation_Bot',
  'Audit_Log_Archiver',
  'System_Health_Monitor'
];

export const PROCESS_NAMES = [
  'Q3_Vendor_Reconciliation',
  'Daily_Timesheet_Sync',
  'New_Hire_Access_Provisioning',
  'Monthly_Tax_Filing_Prep',
  'Support_Ticket_Routing',
  'Legacy_DB_Migration',
  'Daily_Sales_Aggregation',
  'Expense_Report_Validation',
  'Security_Patch_Deployment',
  'Inventory_Restock_Alerts'
];

export const FAILURE_REASONS = [
  'SelectorTimeoutException',
  'DatabaseConnectionLost',
  'InvalidCredentials',
  'API_RateLimitExceeded',
  'ElementNotFound',
  'UnhandledUIModal',
  'FileAccessDenied',
  'NetworkTimeout',
  'DataFormatMismatch',
  'UnexpectedApplicationState'
];

export function generateId(): RecordId {
  return uuidv4() as RecordId;
}

export function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// Default probability weights for statuses
export function weightedRandomStatus(): ExecutionStatus {
  const r = Math.random();
  if (r < 0.60) return 'running';    // 60% running
  if (r < 0.85) return 'completed';  // 25% completed
  if (r < 0.90) return 'queued';     // 5% queued
  if (r < 0.95) return 'paused';     // 5% paused
  return 'failed';                   // 5% failed
}

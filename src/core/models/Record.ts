import type { RecordId, Timestamp } from '../../types/common';

/**
 * RpaRecord — Core domain model for an RPA automation execution
 */
export interface RpaRecord {
  id: RecordId;
  project_id: string;
  project_name: string;
  project_status: string;
  automation_type: string;
  robots_deployed: number;
  budget_usd: number;
  annual_savings_usd: number;
  roi_percent: number;
  department: string;
  implementation_partner: string;
  country: string;
  industry: string;
  employee_hours_saved: number;
  ai_enabled: string;
  cloud_deployment: string;
  start_date: string;
  completion_date: string;
  
  // Keep required base fields used across the app if any, or map everything to these
  // Adding these generic ones so that deep telemetry Inspector doesn't break if it expects them
  performance?: {
    cpuPercent: number;
    memoryMb: number;
    diskIoMs: number;
    latencyMs: number;
    retries: number;
    queuePosition: number;
  };
  network?: {
    hostname: string;
    ipAddress: string;
    connectionType: string;
    packetLossPercent: number;
    pingMs: number;
  };
  execution?: {
    currentStep: string;
    progressPercent: number;
    healthScore: number;
  };
  timeline?: {
    id: string;
    timestamp: Timestamp;
    title: string;
    type: 'info' | 'warning' | 'error' | 'success';
  }[];
  
  // Metadata for context
  lastRunTimestamp: Timestamp;
  lastUpdated: Timestamp;
  
  // Optional for backward compatibility with the generator/UI while refactoring
  internal_uid?: string; 
}

/** Severity mapped from status for UI coloring */
export type Severity = 'critical' | 'warning' | 'healthy' | 'info';

/** Helper to map status to UI severity */
export function statusToSeverity(status: string): Severity {
  const s = status?.toLowerCase() || '';
  switch (s) {
    case 'failed':
    case 'error':
      return 'critical';
    case 'paused':
    case 'suspended':
      return 'warning';
    case 'completed':
    case 'running':
    case 'active':
    case 'success':
      return 'healthy';
    case 'queued':
    case 'pending':
      return 'info';
    default:
      return 'info';
  }
}

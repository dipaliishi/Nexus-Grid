import type { RpaRecord } from '../models/Record';
import type { StreamConfig, OnBatchCallback } from './types';
import type { RecordId } from '../../types/common';
import type { StreamStatus } from '../models/StreamStatus';
import type { SimulationMode, SimulationProfile } from '../models/SimulationProfile';
import { SIMULATION_PROFILES } from '../models/SimulationProfile';
import { DEFAULT_STREAM_CONFIG } from './types';

declare global {
  interface Window {
    initializeRpaStream?: (callback: (batch: any[]) => void, csvUrl: string) => void;
  }
}

/**
 * StreamEngine — The main streaming orchestrator using Official Pipeline.
 */
export class StreamEngine {
  private config: StreamConfig;
  private profile: SimulationProfile;
  private status: StreamStatus = 'idle';
  private onBatch: OnBatchCallback | null = null;
  private existingRecords: RpaRecord[] = [];
  private totalGenerated = 0;
  private initialized = false;

  constructor(config: Partial<StreamConfig> = {}) {
    this.config = { ...DEFAULT_STREAM_CONFIG, ...config };
    this.profile = SIMULATION_PROFILES.normal;
  }

  setOnBatch(callback: OnBatchCallback): void {
    this.onBatch = callback;
  }

  setExistingRecords(records: RpaRecord[]): void {
    this.existingRecords = records;
  }

  setProfile(mode: SimulationMode) {
    this.profile = SIMULATION_PROFILES[mode];
  }

  getProfileMode(): SimulationMode {
    return this.profile.mode;
  }

  start(): void {
    if (this.status === 'running') return;
    this.status = 'running';

    if (!this.initialized && typeof window !== 'undefined' && window.initializeRpaStream) {
      this.initialized = true;
      window.initializeRpaStream((incomingBatch: any[]) => {
        this.handleIncomingBatch(incomingBatch);
      }, '/automation_projects.csv');
    }
  }

  pause(): void {
    if (this.status !== 'running') return;
    this.status = 'paused';
  }

  resume(): void {
    if (this.status !== 'paused') return;
    this.status = 'running';
  }

  stop(): void {
    this.status = 'stopped';
    this.totalGenerated = 0;
  }

  reset(): void {
    this.stop();
    this.status = 'idle';
    this.existingRecords = [];
  }

  getStatus(): StreamStatus {
    return this.status;
  }

  getTotalGenerated(): number {
    return this.totalGenerated;
  }

  updateConfig(partial: Partial<StreamConfig>): void {
    this.config = { ...this.config, ...partial };
  }

  destroy(): void {
    this.stop();
    this.onBatch = null;
    this.existingRecords = [];
  }

  private handleIncomingBatch(rawBatch: any[]): void {
    if (this.status !== 'running') return; // Ignore updates if paused

    const newRecords: RpaRecord[] = [];
    const updatedRecords: RpaRecord[] = [];
    
    // Map raw dataset to our RpaRecord schema
    const batch = rawBatch.map(row => {
      const isExisting = this.existingRecords.some(r => r.project_id === row.project_id);
      const record: RpaRecord = {
        id: isExisting ? this.existingRecords.find(r => r.project_id === row.project_id)!.id : crypto.randomUUID() as RecordId,
        project_id: row.project_id || crypto.randomUUID(),
        internal_uid: row.internal_uid,
        project_name: row.project_name || 'Unknown Project',
        project_status: row.project_status || 'Active',
        automation_type: row.automation_type || 'General',
        robots_deployed: parseInt(row.robots_deployed) || 0,
        budget_usd: parseInt(row.budget_usd) || 0,
        annual_savings_usd: parseInt(row.annual_savings_usd) || 0,
        roi_percent: parseFloat(row.roi_percent) || 0,
        department: row.department || 'Operations',
        implementation_partner: row.implementation_partner || 'Internal',
        country: row.country || 'Global',
        industry: row.industry || 'Various',
        employee_hours_saved: parseInt(row.employee_hours_saved) || 0,
        ai_enabled: row.ai_enabled || 'No',
        cloud_deployment: row.cloud_deployment || 'No',
        start_date: row.start_date || new Date().toISOString(),
        completion_date: row.completion_date || '',
        lastRunTimestamp: Date.now(),
        lastUpdated: Date.now(),
      };
      return { record, isExisting };
    });

    for (const item of batch) {
      if (item.isExisting) {
        updatedRecords.push(item.record);
      } else {
        newRecords.push(item.record);
      }
    }

    this.totalGenerated += newRecords.length;

    if (this.onBatch && (newRecords.length > 0 || updatedRecords.length > 0)) {
      this.onBatch(newRecords, updatedRecords);
    }
  }
}

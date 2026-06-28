import type { RpaRecord } from '../../core/models/Record';
import type { StreamStatus, StreamStats } from '../../core/models/StreamStatus';
import type { StreamConfig } from '../../core/streaming/types';
import { DEFAULT_STREAM_CONFIG } from '../../core/streaming/types';
import { createEmptyStreamStats } from '../../core/models/StreamStatus';
import type { SimulationProfile } from '../../core/models/SimulationProfile';
import { SIMULATION_PROFILES } from '../../core/models/SimulationProfile';

/** Stream state shape */
export interface StreamState {
  status: StreamStatus;
  records: RpaRecord[];
  uniqueProjects: Record<string, RpaRecord>;
  config: StreamConfig;
  stats: StreamStats;
  profile: SimulationProfile;
}

/** Stream action types */
export type StreamAction =
  | { type: 'APPEND_BATCH'; payload: { newRecords: RpaRecord[]; updatedRecords: RpaRecord[] } }
  | { type: 'SET_STATUS'; payload: StreamStatus }
  | { type: 'UPDATE_CONFIG'; payload: Partial<StreamConfig> }
  | { type: 'UPDATE_STATS'; payload: Partial<StreamStats> }
  | { type: 'UPDATE_PROFILE'; payload: SimulationProfile }
  | { type: 'CLEAR' };

/** Initial stream state */
export const initialStreamState: StreamState = {
  status: 'idle',
  records: [],
  uniqueProjects: {},
  config: DEFAULT_STREAM_CONFIG,
  stats: createEmptyStreamStats(),
  profile: SIMULATION_PROFILES.normal,
};

/** Stream reducer — handles all stream state transitions */
export function streamReducer(state: StreamState, action: StreamAction): StreamState {
  switch (action.type) {
    case 'APPEND_BATCH': {
      const { newRecords, updatedRecords } = action.payload;
      let records = state.records;
      const uniqueProjects = { ...state.uniqueProjects };
      
      const allIncoming = [...newRecords, ...updatedRecords];

      // Update uniqueProjects map
      for (const record of allIncoming) {
        if (record.project_id) {
          uniqueProjects[record.project_id] = record;
        }
      }

      // Apply updates to existing records in the grid buffer
      if (updatedRecords.length > 0) {
        const updateMap = new Map(updatedRecords.map((r) => [r.id, r]));
        records = records.map((r) => updateMap.get(r.id) ?? r);
      }

      // Append new records to the grid buffer
      if (newRecords.length > 0) {
        records = [...records, ...newRecords];
      }

      // FIFO eviction ONLY for the grid view if over max
      if (records.length > state.config.maxRecords) {
        records = records.slice(records.length - state.config.maxRecords);
      }

      return {
        ...state,
        records,
        uniqueProjects,
        stats: {
          ...state.stats,
          totalRawEvents: state.stats.totalRawEvents + allIncoming.length,
          totalGenerated: state.stats.totalGenerated + newRecords.length,
          totalBatches: state.stats.totalBatches + 1,
          lastFlushTimestamp: Date.now(),
          bufferSize: records.length,
        },
      };
    }

    case 'SET_STATUS':
      return { ...state, status: action.payload };

    case 'UPDATE_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } };

    case 'UPDATE_STATS':
      return { ...state, stats: { ...state.stats, ...action.payload } };

    case 'UPDATE_PROFILE':
      return { ...state, profile: action.payload };

    case 'CLEAR':
      return {
        ...state,
        records: [],
        uniqueProjects: {},
        stats: createEmptyStreamStats(),
      };

    default:
      return state;
  }
}

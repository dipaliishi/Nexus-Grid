/** Streaming engine configuration and event types */
import type { RpaRecord } from '../models/Record';

/** Configuration for the stream engine */
export interface StreamConfig {
  /** Tick interval in milliseconds — how often new records are generated */
  tickRate: number;
  /** Number of records to generate per tick */
  batchSize: number;
  /** Maximum records to keep in memory (FIFO eviction) */
  maxRecords: number;
  /** Buffer flush threshold — flush when buffer reaches this size */
  flushThreshold: number;
  /** Whether to update existing records or only create new ones */
  updateExisting: boolean;
  /** Percentage of ticks that update existing records vs create new (0-100) */
  updateRatio: number;
}

/** Default stream configuration */
export const DEFAULT_STREAM_CONFIG: StreamConfig = {
  tickRate: 300,
  batchSize: 5,
  maxRecords: 5000,
  flushThreshold: 5,
  updateExisting: true,
  updateRatio: 40,
};

/** Callback type for batch events */
export type OnBatchCallback = (records: RpaRecord[], updates: RpaRecord[]) => void;

/** Callback type for stats updates */
export type OnStatsCallback = (stats: { generated: number; buffered: number }) => void;

/** Stream engine lifecycle status */
export type StreamStatus = 'idle' | 'running' | 'paused' | 'stopped';

/** Stream statistics */
export interface StreamStats {
  /** Total raw events received from stream */
  totalRawEvents: number;
  /** Total records generated since start */
  totalGenerated: number;
  /** Records generated per second (recent average) */
  recordsPerSecond: number;
  /** Total batches flushed */
  totalBatches: number;
  /** Timestamp of last batch flush */
  lastFlushTimestamp: number;
  /** Current buffer size */
  bufferSize: number;
}

/** Creates empty stream stats */
export function createEmptyStreamStats(): StreamStats {
  return {
    totalRawEvents: 0,
    totalGenerated: 0,
    recordsPerSecond: 0,
    totalBatches: 0,
    lastFlushTimestamp: 0,
    bufferSize: 0,
  };
}

import type { RpaRecord } from '../models/Record';

/**
 * StreamBuffer — A bounded FIFO queue that accumulates records
 * between React render cycles, then flushes them as a batch.
 * This prevents flooding the reducer with per-record dispatches.
 */
export class StreamBuffer {
  private newRecords: RpaRecord[] = [];
  private updatedRecords: RpaRecord[] = [];
  private readonly maxSize: number;

  constructor(maxSize = 100) {
    this.maxSize = maxSize;
  }

  /** Add new records to the buffer */
  pushNew(records: RpaRecord[]): void {
    this.newRecords.push(...records);
    // Enforce max buffer size (drop oldest if full)
    if (this.newRecords.length > this.maxSize) {
      this.newRecords = this.newRecords.slice(-this.maxSize);
    }
  }

  /** Add updated records to the buffer */
  pushUpdates(records: RpaRecord[]): void {
    this.updatedRecords.push(...records);
    if (this.updatedRecords.length > this.maxSize) {
      this.updatedRecords = this.updatedRecords.slice(-this.maxSize);
    }
  }

  /** Get current buffer size (new + updates) */
  get size(): number {
    return this.newRecords.length + this.updatedRecords.length;
  }

  /** Check if buffer has reached flush threshold */
  shouldFlush(threshold: number): boolean {
    return this.size >= threshold;
  }

  /** Flush the buffer, returning all accumulated records and clearing */
  flush(): { newRecords: RpaRecord[]; updatedRecords: RpaRecord[] } {
    const result = {
      newRecords: [...this.newRecords],
      updatedRecords: [...this.updatedRecords],
    };
    this.newRecords = [];
    this.updatedRecords = [];
    return result;
  }

  /** Clear the buffer without returning records */
  clear(): void {
    this.newRecords = [];
    this.updatedRecords = [];
  }
}

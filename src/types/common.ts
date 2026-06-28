/** Utility types shared across the application */

/** Makes selected properties optional */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Branded types for type-safe IDs */
export type Brand<K, T> = K & { __brand: T };
export type RecordId = Brand<string, 'RecordId'>;

/** Common timestamp in milliseconds */
export type Timestamp = number;

/** RPA Execution Status */
export type ExecutionStatus = 'running' | 'completed' | 'failed' | 'queued' | 'paused';

/** Enterprise Departments */
export type Department = 'Finance' | 'HR' | 'IT' | 'Operations' | 'Legal';

/** Generic Sort Direction */
export type SortDirection = 'asc' | 'desc' | 'none';

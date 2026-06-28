export type SimulationMode = 'normal' | 'burst' | 'storm';

export interface SimulationProfile {
  mode: SimulationMode;
  /** Tick interval in ms */
  tickRateMs: number;
  /** Number of records generated per tick */
  batchSize: number;
  /** Probability of updating an existing record vs generating a new one */
  updateProbability: number;
  /** Probability of a generated record failing immediately */
  failureProbability: number;
}

export const SIMULATION_PROFILES: Record<SimulationMode, SimulationProfile> = {
  normal: {
    mode: 'normal',
    tickRateMs: 50,
    batchSize: 20,
    updateProbability: 0.95, // mostly updates
    failureProbability: 0.05,
  },
  burst: {
    mode: 'burst',
    tickRateMs: 16, // Very fast ticks (approx 60fps)
    batchSize: 100, // Large batches
    updateProbability: 0.5, // 50% new records, 50% updates
    failureProbability: 0.1,
  },
  storm: {
    mode: 'storm',
    tickRateMs: 50,
    batchSize: 50,
    updateProbability: 0.7,
    failureProbability: 0.8, // 80% failure rate (catastrophic)
  },
};

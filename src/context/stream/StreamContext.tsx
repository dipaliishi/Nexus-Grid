import { createContext, useContext, useReducer, useRef, useEffect, useCallback, type ReactNode } from 'react';
import type { RpaRecord } from '../../core/models/Record';
import type { StreamStatus } from '../../core/models/StreamStatus';
import type { StreamConfig } from '../../core/streaming/types';
import { StreamEngine } from '../../core/streaming/StreamEngine';
import { streamReducer, initialStreamState, type StreamState, type StreamAction } from './streamReducer';

import type { SimulationMode } from '../../core/models/SimulationProfile';
import { SIMULATION_PROFILES } from '../../core/models/SimulationProfile';

/** Values exposed by StreamContext */
interface StreamContextValue {
  state: StreamState;
  dispatch: React.Dispatch<StreamAction>;
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  reset: () => void;
  updateConfig: (config: Partial<StreamConfig>) => void;
  setProfile: (mode: SimulationMode) => void;
}

const StreamContext = createContext<StreamContextValue | null>(null);

/** StreamProvider — Manages the stream engine lifecycle and state */
export function StreamProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(streamReducer, initialStreamState);
  const engineRef = useRef<StreamEngine | null>(null);
  const recordsRef = useRef<RpaRecord[]>([]);

  // Keep recordsRef in sync (avoid stale closure in engine callback)
  recordsRef.current = state.records;

  // Initialize engine once
  useEffect(() => {
    const engine = new StreamEngine(state.config);

    engine.setOnBatch((newRecords: RpaRecord[], updatedRecords: RpaRecord[]) => {
      dispatch({ type: 'APPEND_BATCH', payload: { newRecords, updatedRecords } });
    });

    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep engine's existing records reference in sync for updates
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setExistingRecords(Object.values(state.uniqueProjects));
    }
  }, [state.uniqueProjects]);

  const start = useCallback(() => {
    engineRef.current?.start();
    dispatch({ type: 'SET_STATUS', payload: 'running' });
  }, []);

  const pause = useCallback(() => {
    engineRef.current?.pause();
    dispatch({ type: 'SET_STATUS', payload: 'paused' });
  }, []);

  const resume = useCallback(() => {
    engineRef.current?.resume();
    dispatch({ type: 'SET_STATUS', payload: 'running' });
  }, []);

  const stop = useCallback(() => {
    engineRef.current?.stop();
    dispatch({ type: 'SET_STATUS', payload: 'stopped' });
  }, []);

  const reset = useCallback(() => {
    engineRef.current?.reset();
    dispatch({ type: 'CLEAR' });
    dispatch({ type: 'SET_STATUS', payload: 'idle' });
  }, []);

  const updateConfig = useCallback((config: Partial<StreamConfig>) => {
    engineRef.current?.updateConfig(config);
    dispatch({ type: 'UPDATE_CONFIG', payload: config });
  }, []);

  const setProfile = useCallback((mode: SimulationMode) => {
    engineRef.current?.setProfile(mode);
    const profile = SIMULATION_PROFILES[mode] || SIMULATION_PROFILES.normal;
    dispatch({ type: 'UPDATE_PROFILE', payload: profile });
  }, []);

  const value: StreamContextValue = {
    state,
    dispatch,
    start,
    pause,
    resume,
    stop,
    reset,
    updateConfig,
    setProfile,
  };

  return (
    <StreamContext.Provider value={value}>
      {children}
    </StreamContext.Provider>
  );
}

/** Hook to access stream context */
export function useStreamContext(): StreamContextValue {
  const ctx = useContext(StreamContext);
  if (!ctx) {
    throw new Error('useStreamContext must be used within a StreamProvider');
  }
  return ctx;
}

/** Selective hook — status only */
export function useStreamStatus(): StreamStatus {
  return useStreamContext().state.status;
}

/** Selective hook — records only */
export function useStreamRecords(): RpaRecord[] {
  return useStreamContext().state.records;
}

/** Selective hook — master dataset only */
export function useAllStreamRecords(): RpaRecord[] {
  return Object.values(useStreamContext().state.uniqueProjects);
}

import { createContext, useContext, useReducer, useMemo, useCallback, type ReactNode } from 'react';
import type { RpaRecord } from '../../core/models/Record';
import type { FilterCriteria } from '../../core/models/FilterCriteria';
import type { SortConfig } from '../../core/models/SortConfig';
import { filterRecords } from '../../core/data/FilterEngine';
import { sortRecords } from '../../core/data/SortEngine';
import { searchRecords } from '../../core/data/SearchEngine';
import { dataReducer, initialDataState, type DataState, type DataAction } from './dataReducer';
import { useStreamRecords } from '../stream/StreamContext';

/** Values exposed by DataContext */
interface DataContextValue {
  /** Raw data state (filters, sort, search) */
  dataState: DataState;
  /** Dispatch for data actions */
  dispatch: React.Dispatch<DataAction>;
  /** Processed records (filtered + sorted + searched) */
  processedRecords: RpaRecord[];
  /** Convenience: set sort */
  setSort: (config: SortConfig) => void;
  /** Convenience: set search */
  setSearch: (term: string) => void;
  /** Convenience: toggle a filter value */
  toggleFilter: (field: keyof FilterCriteria, value: string) => void;
  /** Convenience: clear all filters */
  clearFilters: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);

/** DataProvider — Processes raw stream records through filter/sort/search pipeline */
export function DataProvider({ children }: { children: ReactNode }) {
  const records = useStreamRecords();
  const [dataState, dispatch] = useReducer(dataReducer, initialDataState);

  // Processing pipeline: filter → search → sort
  const processedRecords = useMemo(() => {
    let result = filterRecords(records, dataState.filters);
    result = searchRecords(result, dataState.searchTerm);
    result = sortRecords(result, dataState.sortConfig);
    return result;
  }, [records, dataState.filters, dataState.searchTerm, dataState.sortConfig]);

  // Convenience action creators
  const setSort = useCallback((config: SortConfig) => {
    dispatch({ type: 'SET_SORT', payload: config });
  }, []);

  const setSearch = useCallback((term: string) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  }, []);

  const toggleFilter = useCallback((field: keyof FilterCriteria, value: string) => {
    dispatch({ type: 'TOGGLE_FILTER_VALUE', payload: { field, value } });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTERS' });
  }, []);

  const value: DataContextValue = {
    dataState,
    dispatch,
    processedRecords,
    setSort,
    setSearch,
    toggleFilter,
    clearFilters,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

/** Hook to access data context */
export function useDataContext(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useDataContext must be used within a DataProvider');
  }
  return ctx;
}

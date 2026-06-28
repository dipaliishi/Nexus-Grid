import type { FilterCriteria } from '../../core/models/FilterCriteria';
import type { SortConfig } from '../../core/models/SortConfig';
import { createEmptyFilterCriteria } from '../../core/models/FilterCriteria';
import { DEFAULT_SORT_CONFIG } from '../../core/models/SortConfig';

/** Data context state shape */
export interface DataState {
  filters: FilterCriteria;
  sortConfig: SortConfig;
  searchTerm: string;
}

/** Data action types */
export type DataAction =
  | { type: 'SET_FILTER'; payload: { field: keyof FilterCriteria; values: string[] } }
  | { type: 'TOGGLE_FILTER_VALUE'; payload: { field: keyof FilterCriteria; value: string } }
  | { type: 'REMOVE_FILTER'; payload: { field: keyof FilterCriteria } }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'SET_SORT'; payload: SortConfig }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'RESET' };

/** Initial data state */
export const initialDataState: DataState = {
  filters: createEmptyFilterCriteria(),
  sortConfig: DEFAULT_SORT_CONFIG,
  searchTerm: '',
};

/** Data reducer */
export function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.field]: action.payload.values },
      };

    case 'TOGGLE_FILTER_VALUE': {
      const { field, value } = action.payload;
      const currentValues = state.filters[field] as string[];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return {
        ...state,
        filters: { ...state.filters, [field]: newValues },
      };
    }

    case 'REMOVE_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.field]: [] },
      };

    case 'CLEAR_FILTERS':
      return {
        ...state,
        filters: createEmptyFilterCriteria(),
      };

    case 'SET_SORT':
      return { ...state, sortConfig: action.payload };

    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload };

    case 'RESET':
      return initialDataState;

    default:
      return state;
  }
}

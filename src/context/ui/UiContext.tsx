import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import { uiReducer, initialUiState, type UiState, type UiAction } from './uiReducer';

/** Values exposed by UiContext */
interface UiContextValue {
  uiState: UiState;
  dispatch: React.Dispatch<UiAction>;
  toggleSidebar: () => void;
  toggleRightPanel: () => void;
  toggleTheme: () => void;
}

const UiContext = createContext<UiContextValue | null>(null);

/** UiProvider — Manages UI-only state (sidebar, theme) */
export function UiProvider({ children }: { children: ReactNode }) {
  const [uiState, dispatch] = useReducer(uiReducer, initialUiState);

  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  }, []);

  const toggleRightPanel = useCallback(() => {
    dispatch({ type: 'TOGGLE_RIGHT_PANEL' });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({ type: 'TOGGLE_THEME' });
  }, []);

  // Apply theme class to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', uiState.theme);
  }, [uiState.theme]);

  const value: UiContextValue = {
    uiState,
    dispatch,
    toggleSidebar,
    toggleRightPanel,
    toggleTheme,
  };

  return (
    <UiContext.Provider value={value}>
      {children}
    </UiContext.Provider>
  );
}

/** Hook to access UI context */
export function useUiContext(): UiContextValue {
  const ctx = useContext(UiContext);
  if (!ctx) {
    throw new Error('useUiContext must be used within a UiProvider');
  }
  return ctx;
}

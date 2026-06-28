import { useRef, useCallback } from 'react';

/**
 * useStableCallback — Returns a stable function reference that always
 * calls the latest version of the callback. Prevents child re-renders
 * caused by new function references on every parent render.
 */
export function useStableCallback<T extends (...args: never[]) => unknown>(callback: T): T {
  const callbackRef = useRef<T>(callback);
  callbackRef.current = callback;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(((...args: Parameters<T>) => callbackRef.current(...args)) as T, []);
}

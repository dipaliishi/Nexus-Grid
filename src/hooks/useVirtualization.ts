import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { VirtualScrollEngine, type VirtualScrollState } from '../core/engine/VirtualScrollEngine';

interface UseVirtualizationProps {
  itemCount: number;
  itemHeight: number;
  containerHeight: number;
  overscanCount?: number;
}

export function useVirtualization({
  itemCount,
  itemHeight,
  containerHeight,
  overscanCount = 5,
}: UseVirtualizationProps) {
  const [scrollTop, setScrollTop] = useState(0);

  // Instantiate the engine once
  const engine = useMemo(
    () =>
      new VirtualScrollEngine({
        itemHeight,
        containerHeight,
        totalItems: itemCount,
        overscanCount,
      }),
    [itemHeight, containerHeight, overscanCount, itemCount]
  );

  // Update engine config if props change (except scrollTop)
  useEffect(() => {
    engine.updateConfig({
      itemHeight,
      containerHeight,
      totalItems: itemCount,
      overscanCount,
    });
  }, [engine, itemCount, itemHeight, containerHeight, overscanCount]);

  // Calculate the current state synchronously during render
  const virtualState: VirtualScrollState = useMemo(
    () => engine.calculateState(scrollTop),
    [engine, scrollTop]
  );

  const containerRef = useRef<HTMLDivElement>(null);

  const onScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return {
    virtualState,
    containerRef,
    onScroll,
  };
}

export interface VirtualScrollConfig {
  itemHeight: number;
  containerHeight: number;
  totalItems: number;
  overscanCount?: number;
}

export interface VirtualScrollState {
  startIndex: number;
  endIndex: number;
  totalHeight: number;
  offsetY: number;
}

/**
 * VirtualScrollEngine — Pure calculation engine for virtualized lists.
 * Extracts the complex math out of React, making it easily unit testable.
 */
export class VirtualScrollEngine {
  private config: Required<VirtualScrollConfig>;

  constructor(config: VirtualScrollConfig) {
    this.config = {
      ...config,
      overscanCount: config.overscanCount ?? 5,
    };
  }

  updateConfig(newConfig: Partial<VirtualScrollConfig>) {
    this.config = { ...this.config, ...newConfig };
  }

  calculateState(scrollTop: number): VirtualScrollState {
    const { itemHeight, containerHeight, totalItems, overscanCount } = this.config;

    // The total scrollable height
    const totalHeight = totalItems * itemHeight;

    // Find the first visible index
    let startIndex = Math.floor(scrollTop / itemHeight);
    
    // Calculate how many items fit in the viewport
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    
    // Find the last visible index
    let endIndex = startIndex + visibleCount;

    // Apply overscan
    startIndex = Math.max(0, startIndex - overscanCount);
    endIndex = Math.min(totalItems - 1, endIndex + overscanCount);

    // Calculate the absolute Y offset for the first rendered item
    const offsetY = startIndex * itemHeight;

    return {
      startIndex,
      endIndex,
      totalHeight,
      offsetY,
    };
  }
}

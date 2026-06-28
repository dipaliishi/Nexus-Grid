import { useState, useEffect, useRef } from 'react';

export interface TelemetryData {
  fps: number;
  memoryMb: number | null;
}

export function useTelemetry(): TelemetryData {
  const [data, setData] = useState<TelemetryData>({ fps: 0, memoryMb: null });
  const frameRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    let active = true;

    const measure = (now: number) => {
      if (!active) return;
      frameRef.current += 1;
      const elapsed = now - lastTimeRef.current;
      
      // Update once a second
      if (elapsed >= 1000) {
        let memoryMb = null;
        // memory api is non-standard, mostly available in chromium
        const perf = performance as any;
        if (perf.memory && perf.memory.usedJSHeapSize) {
          memoryMb = Math.round(perf.memory.usedJSHeapSize / 1024 / 1024);
        }

        setData({
          fps: Math.round((frameRef.current * 1000) / elapsed),
          memoryMb
        });

        frameRef.current = 0;
        lastTimeRef.current = now;
      }
      
      rafId.current = requestAnimationFrame(measure);
    };

    rafId.current = requestAnimationFrame(measure);

    return () => {
      active = false;
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return data;
}

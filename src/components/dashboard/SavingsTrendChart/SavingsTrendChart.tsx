import { useEffect, useState } from 'react';
import { useDerivedKPIs } from '../../../hooks/useDerivedKPIs';
import { formatNumber } from '../../../utils/formatters';
import styles from './SavingsTrendChart.module.css';

export function SavingsTrendChart() {
  const { totalSavings } = useDerivedKPIs();
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    setHistory((prev) => {
      const next = [...prev, totalSavings];
      if (next.length > 20) return next.slice(1);
      return next;
    });
  }, [totalSavings]);

  // Calculate SVG polyline points
  const width = 200;
  const height = 60;
  
  const min = Math.min(...history, 0);
  const max = Math.max(...history, 100);
  const range = max - min || 1;

  const points = history.map((val, index) => {
    const x = (index / 19) * width; // 20 data points max = 19 segments
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className={styles.chartContainer}>
      <div className={styles.header}>
        <h3 className={styles.title}>Cumulative Savings</h3>
        <div className={styles.value}>${formatNumber(totalSavings)}</div>
      </div>
      
      <div className={styles.chartWrapper}>
        <svg className={styles.svg} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <polyline
            className={styles.line}
            points={points}
          />
          {/* Fill under line */}
          <polygon
            className={styles.fill}
            points={`0,${height} ${points} ${width},${height}`}
          />
        </svg>
      </div>
    </div>
  );
}

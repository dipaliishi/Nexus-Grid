import { useDerivedKPIs } from '../../../hooks/useDerivedKPIs';
import { clsx } from '../../../utils/clsx';
import { formatPercentage } from '../../../utils/formatters';
import styles from './AutomationHealthGauge.module.css';

export function AutomationHealthGauge() {
  const { aiAdoptionRate } = useDerivedKPIs();

  // Calculate SVG stroke dasharray (circumference is ~283 for r=45)
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (aiAdoptionRate / 100) * circumference;

  const getColorClass = () => {
    if (aiAdoptionRate >= 80) return styles.healthy;
    if (aiAdoptionRate >= 50) return styles.warning;
    return styles.critical;
  };

  return (
    <div className={styles.gaugeContainer}>
      <h3 className={styles.title}>AI Adoption</h3>
      <div className={styles.gaugeWrapper}>
        <svg className={styles.svg} viewBox="0 0 100 100">
          <circle
            className={styles.track}
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
          />
          <circle
            className={clsx(styles.progress, getColorClass())}
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className={styles.label}>
          <span className={styles.value}>{formatPercentage(aiAdoptionRate)}</span>
        </div>
      </div>
    </div>
  );
}

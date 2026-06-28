import { memo } from 'react';
import type { Severity } from '../../../core/models/Record';
import { clsx } from '../../../utils/clsx';
import styles from './Badge.module.css';

interface BadgeProps {
  severity: Severity;
  label: string;
  showDot?: boolean;
  className?: string;
}

export const Badge = memo(function Badge({ severity, label, showDot = true, className }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[severity], className)}>
      {showDot && <span className={styles.dot} />}
      {label}
    </span>
  );
});

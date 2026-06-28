import { memo } from 'react';
import type { StreamStatus } from '../../../core/models/StreamStatus';
import { clsx } from '../../../utils/clsx';
import styles from './StatusIndicator.module.css';

interface StatusIndicatorProps {
  status: StreamStatus;
}

const STATUS_LABELS: Record<StreamStatus, string> = {
  idle: 'Idle',
  running: 'Live',
  paused: 'Paused',
  stopped: 'Stopped',
};

export const StatusIndicator = memo(function StatusIndicator({ status }: StatusIndicatorProps) {
  return (
    <div className={clsx(styles.indicator, styles[status])} aria-label={`Stream status: ${status}`}>
      <span className={styles.dot} />
      <span>{STATUS_LABELS[status]}</span>
    </div>
  );
});

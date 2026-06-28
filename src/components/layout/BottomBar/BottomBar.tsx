import { useStreamContext } from '../../../context/stream/StreamContext';
import { useTelemetry } from '../../../hooks/useTelemetry';
import { clsx } from '../../../utils/clsx';
import styles from './BottomBar.module.css';

export function BottomBar() {
  const { state } = useStreamContext();
  const { fps, memoryMb } = useTelemetry();

  return (
    <div className={styles.bottomBar}>
      <div className={styles.leftGroup}>
        <div className={styles.item}>
          <span className={clsx(styles.dot, state.status === 'running' ? styles.dotLive : '')}></span>
          {state.status === 'running' ? 'Live' : 'Paused'}
        </div>
        <div className={styles.divider}></div>
        <div className={styles.item}>
          Tick: {state.config.tickRate}ms
        </div>
        <div className={styles.divider}></div>
        <div className={styles.item}>
          Q: 0
        </div>
        <div className={styles.divider}></div>
        <div className={styles.item}>
          Rows: {state.records.length}/10000
        </div>
      </div>
      
      <div className={styles.rightGroup}>
        <div className={styles.item}>
          FPS: <span className={fps >= 50 ? styles.healthy : styles.warning}>{fps}</span>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.item}>
          Heap: {memoryMb || '--'}MB
        </div>
        <div className={styles.divider}></div>
        <div className={styles.item}>
          {state.status === 'running' ? Math.floor(1000 / state.config.tickRate) : 0}/s
        </div>
      </div>
    </div>
  );
}

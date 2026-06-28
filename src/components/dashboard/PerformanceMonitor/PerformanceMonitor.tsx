import { useState } from 'react';
import { useTelemetry } from '../../../hooks/useTelemetry';
import { useStreamContext } from '../../../context/stream/StreamContext';
import { Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './PerformanceMonitor.module.css';

export function PerformanceMonitor() {
  const { fps, memoryMb } = useTelemetry();
  const { state } = useStreamContext();
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div 
      layout
      className={styles.floatingPanel}
      onClick={() => !isExpanded && setIsExpanded(true)}
      style={{ cursor: isExpanded ? 'default' : 'pointer' }}
      whileHover={!isExpanded ? { scale: 1.05 } : {}}
    >
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Terminal size={14} className={styles.headerIcon} />
          <AnimatePresence>
            {!isExpanded && (
              <motion.span 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className={styles.fpsMini}
              >
                {fps} FPS
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        
        {isExpanded && (
          <button className={styles.minimizeBtn} onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
            −
          </button>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={styles.grid}
          >
            <div className={styles.row}>
              <span className={styles.label}>FPS</span>
              <span className={fps >= 50 ? styles.valueHealthy : styles.valueWarning}>
                {String(fps).padStart(4, ' ')}
              </span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Heap</span>
              <span className={styles.value}>
                {String(memoryMb || '--').padStart(2, ' ')} MB
              </span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Nodes</span>
              <span className={styles.value}>
                {state.records.length}
              </span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Updates/s</span>
              <span className={styles.value}>
                {String(state.status === 'running' ? Math.floor(1000 / state.config.tickRate) : 0).padStart(4, ' ')}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

import { useStreamStatus } from '../../../context/stream/StreamContext';
import { Bot, SearchX } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './TableEmpty.module.css';

export function TableEmpty() {
  const status = useStreamStatus();
  const isIdle = status === 'idle' || status === 'stopped';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={styles.empty}
    >
      <div className={styles.iconWrapper}>
        {isIdle ? <Bot size={48} strokeWidth={1} /> : <SearchX size={48} strokeWidth={1} />}
      </div>
      <div className={styles.title}>
        {isIdle ? 'Stream not started' : 'No matching records'}
      </div>
      <div className={styles.description}>
        {isIdle
          ? 'Click the play button to start streaming live server metrics. Data will populate automatically.'
          : 'Try adjusting your filters or search query to find matching records.'}
      </div>
    </motion.div>
  );
}

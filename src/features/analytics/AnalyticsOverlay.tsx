import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BarChart2 } from 'lucide-react';
import { AnalyticsCharts } from './Charts';
import { useStreamContext, useAllStreamRecords } from '../../context/stream/StreamContext';
import { useDerivedKPIs } from '../../hooks/useDerivedKPIs';
import { formatPercentage, formatNumber, formatCurrencyCompact, formatCompact } from '../../utils/formatters';
import styles from './AnalyticsOverlay.module.css';

interface AnalyticsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AnalyticsOverlay({ isOpen, onClose }: AnalyticsOverlayProps) {
  const { state } = useStreamContext();
  const allRecords = useAllStreamRecords();
  const kpis = useDerivedKPIs();

  // Console validation output
  useEffect(() => {
    if (isOpen) {
      console.log('Analytics Validation');
      console.log(`Unique Projects: ${allRecords.length}`);
      console.log(`Raw Events Received: ${state.stats.totalRawEvents}`);
    }
  }, [isOpen, allRecords.length, state.stats.totalRawEvents]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent scroll on body when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className={styles.overlay}
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.98 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <header className={styles.overlayHeader}>
            <div className={styles.titleContainer}>
              <div className={styles.titleIcon}>
                <BarChart2 size={24} />
              </div>
              <h2 className={styles.title}>Enterprise Analytics Workspace</h2>
            </div>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close Analytics">
              <X size={20} />
            </button>
          </header>

          <div className={styles.scrollArea}>
            <div className={styles.metricsHeader}>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Observed Projects</span>
                <span className={styles.metricValue}>{formatNumber(kpis.totalProjects)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Total Savings (USD)</span>
                <span className={styles.metricValue}>{formatCurrencyCompact(kpis.totalSavings)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Average ROI</span>
                <span className={styles.metricValue}>{formatPercentage(kpis.avgRoi)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Active Projects</span>
                <span className={styles.metricValue}>{formatNumber(kpis.activeProjects)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Completed Projects</span>
                <span className={styles.metricValue}>{formatNumber(kpis.completedProjects)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>AI Adoption Rate</span>
                <span className={styles.metricValue}>{formatPercentage(kpis.aiAdoptionRate)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Cloud Adoption Rate</span>
                <span className={styles.metricValue}>{formatPercentage(kpis.cloudAdoptionRate)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Total Robots</span>
                <span className={styles.metricValue}>{formatCompact(kpis.totalRobots)}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Hours Saved</span>
                <span className={styles.metricValue}>{formatCompact(kpis.totalHoursSaved)}</span>
              </div>
            </div>

            <AnalyticsCharts records={allRecords} />

            <div className={styles.validationFooter}>
              <div>Observed Projects: {formatNumber(allRecords.length)}</div>
              <div>Dataset Size: 50,000</div>
              <div>Coverage: {((allRecords.length / 50000) * 100).toFixed(1)}%</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

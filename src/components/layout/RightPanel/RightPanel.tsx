import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle2, XCircle, Activity, X } from 'lucide-react';
import { useStreamContext } from '../../../context/stream/StreamContext';
import { useUiContext } from '../../../context/ui/UiContext';
import styles from './RightPanel.module.css';

export function RightPanel() {
  const { state } = useStreamContext();
  const { uiState, toggleRightPanel } = useUiContext();
  const recentRecords = state.records.slice(-10).reverse();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const panelContent = (
    <aside className={`${styles.rightPanel} ${isMobile && !uiState.rightPanelOpen ? styles.closed : ''}`}>
      {isMobile && (
        <div className={styles.mobileHeader}>
          <h4>Intelligence Rail</h4>
          <button onClick={toggleRightPanel} className={styles.closeBtn}>
            <X size={18} />
          </button>
        </div>
      )}
      
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>CRITICAL ALERTS</h3>
          <span className={styles.badge}>2</span>
        </div>
        <div className={styles.cardList}>
          <motion.div whileHover={{ scale: 1.02 }} className={styles.alertCard}>
            <div className={styles.cardHeader}>
              <div className={styles.badgeGroup}>
                <div className={styles.statusDotCritical} />
                <span className={styles.alertCategory}>System</span>
              </div>
              <span className={styles.timestamp}>2m ago</span>
            </div>
            <div className={styles.cardBody}>
              <h4>Auth Server Down</h4>
              <p>Primary authentication node unresponsive.</p>
            </div>
            <button className={styles.viewBtn}>View Details <ChevronRight size={12}/></button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className={`${styles.alertCard} ${styles.warningAlert}`}>
            <div className={styles.cardHeader}>
              <div className={styles.badgeGroup}>
                <div className={styles.statusDotWarning} />
                <span className={styles.alertCategory}>Database</span>
              </div>
              <span className={styles.timestamp}>5m ago</span>
            </div>
            <div className={styles.cardBody}>
              <h4>DB Timeout</h4>
              <p>Transaction queue exceeded threshold.</p>
            </div>
            <button className={styles.viewBtnWarning}>View Details <ChevronRight size={12}/></button>
          </motion.div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>AI INSIGHTS</h3>
        </div>
        <div className={styles.cardList}>
          <motion.div whileHover={{ scale: 1.02 }} className={styles.insightCard}>
            <div className={styles.cardHeader}>
              <span className={styles.confidenceBadge}>94% Match</span>
              <span className={styles.timestamp}>12m ago</span>
            </div>
            <div className={styles.cardBody}>
              <h4>Finance Queue Backed Up</h4>
              <p>Consider re-allocating idle bots to clear the backlog.</p>
              <div className={styles.impactBadge}>High Impact</div>
            </div>
            <button className={styles.applyBtn}>Add +5 Bots</button>
          </motion.div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>LIVE EVENTS</h3>
        </div>
        <div className={styles.cardList}>
          <AnimatePresence initial={false}>
            {recentRecords.slice(0, 5).map(record => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                whileHover={{ scale: 1.02 }}
                className={styles.eventCard}
              >
                <div className={styles.cardHeader}>
                  <div className={(record.project_status || '').toLowerCase() === 'failed' ? styles.eventIconCritical : (record.project_status || '').toLowerCase() === 'completed' ? styles.eventIconHealthy : styles.eventIconWarning}>
                    {(record.project_status || '').toLowerCase() === 'failed' && <XCircle size={14} />}
                    {(record.project_status || '').toLowerCase() === 'completed' && <CheckCircle2 size={14} />}
                    {((record.project_status || '').toLowerCase() === 'running' || (record.project_status || '').toLowerCase() === 'active') && <Activity size={14} />}
                  </div>
                  <span className={styles.timestamp}>Just now</span>
                </div>
                <div className={styles.cardBody}>
                  <h4>{record.project_name} - {record.project_status}</h4>
                  <p>Type: {record.automation_type}</p>
                </div>
              </motion.div>
            ))}
            {recentRecords.length === 0 && (
              <div className={styles.emptyState}>No recent events...</div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {uiState.rightPanelOpen && (
          <>
            <motion.div 
              className={styles.overlay} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleRightPanel}
            />
            <motion.div
              className={styles.drawerContainer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {panelContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  return panelContent;
}

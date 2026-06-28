import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useInspectorContext } from '../../context/InspectorContext';
import { useStreamContext } from '../../../../context/stream/StreamContext';
import { Database } from 'lucide-react';
import { InspectorHeader } from '../InspectorHeader/InspectorHeader';
import styles from './InspectorPanel.module.css';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function InspectorPanel() {
  const { isInspectorOpen, selectedRecordId, closeInspector } = useInspectorContext();
  const { state } = useStreamContext();

  const record = state.records.find((r) => r.id === selectedRecordId);

  return (
    <AnimatePresence>
      {isInspectorOpen && record && (
        <>
          <motion.aside
            key="inspector"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={styles.inspector}
          >
            <InspectorHeader record={record} onClose={closeInspector} />

          <motion.div 
            className={styles.content}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            key={record.id} // Re-trigger stagger on record change
          >
            
            {/* Project Details Section */}
            <motion.section variants={staggerItem} className={styles.section}>
              <h3 className={styles.sectionTitle}>Project Overview</h3>
              <div className={styles.card}>
                <div className={styles.grid2}>
                  <div className={styles.field}><label>Project Name</label><span>{record.project_name}</span></div>
                  <div className={styles.field}><label>Status</label><span>{record.project_status}</span></div>
                  <div className={styles.field}><label>Automation Type</label><span>{record.automation_type}</span></div>
                  <div className={styles.field}><label>Department</label><span>{record.department}</span></div>
                  <div className={styles.field}><label>Industry</label><span>{record.industry}</span></div>
                  <div className={styles.field}><label>Country</label><span>{record.country}</span></div>
                </div>
              </div>
            </motion.section>

            {/* Financial Metrics Section */}
            <motion.section variants={staggerItem} className={styles.section}>
              <h3 className={styles.sectionTitle}>Financial Impact</h3>
              <div className={styles.card}>
                <div className={styles.metricRow}>
                  <div className={styles.metricLabel}><Database size={14}/> Budget</div>
                  <div className={styles.metricValue}>${record.budget_usd.toLocaleString()}</div>
                </div>
                <div className={styles.metricRow}>
                  <div className={styles.metricLabel}><Database size={14}/> Annual Savings</div>
                  <div className={styles.metricValue}>${record.annual_savings_usd.toLocaleString()}</div>
                </div>
                <div className={styles.metricRow}>
                  <div className={styles.metricLabel}><Database size={14}/> ROI</div>
                  <div className={styles.metricValue}>{record.roi_percent}%</div>
                </div>
              </div>
            </motion.section>

            {/* Automation Metrics Section */}
            <motion.section variants={staggerItem} className={styles.section}>
              <h3 className={styles.sectionTitle}>Automation Scale</h3>
              <div className={styles.card}>
                <div className={styles.grid2}>
                  <div className={styles.field}><label>Robots Deployed</label><span>{record.robots_deployed}</span></div>
                  <div className={styles.field}><label>Hours Saved</label><span>{record.employee_hours_saved.toLocaleString()} hrs</span></div>
                  <div className={styles.field}><label>AI Enabled</label><span>{record.ai_enabled}</span></div>
                  <div className={styles.field}><label>Cloud Deployment</label><span>{record.cloud_deployment}</span></div>
                </div>
              </div>
            </motion.section>

            {/* Deployment Information */}
            <motion.section variants={staggerItem} className={styles.section}>
              <h3 className={styles.sectionTitle}>Deployment Info</h3>
              <div className={styles.card}>
                <div className={styles.grid2}>
                  <div className={styles.field}><label>Partner</label><span>{record.implementation_partner}</span></div>
                  <div className={styles.field}><label>Start Date</label><span>{record.start_date || 'N/A'}</span></div>
                  <div className={styles.field}><label>Completion</label><span>{record.completion_date || 'Ongoing'}</span></div>
                </div>
              </div>
            </motion.section>

            {/* Timeline Information */}
            <motion.section variants={staggerItem} className={styles.section}>
              <h3 className={styles.sectionTitle}>Timeline</h3>
              <div className={styles.card}>
                <div className={styles.timelineRow}>
                  <div className={styles.timelinePoint}>
                    <div className={styles.timelineDot} />
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineLabel}>Project Start</span>
                      <span className={styles.timelineDate}>{record.start_date || 'N/A'}</span>
                    </div>
                  </div>
                  <div className={styles.timelineLine} />
                  <div className={styles.timelinePoint}>
                    <div className={styles.timelineDotActive} />
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineLabel}>Completion</span>
                      <span className={styles.timelineDate}>{record.completion_date || 'Ongoing'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

          </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

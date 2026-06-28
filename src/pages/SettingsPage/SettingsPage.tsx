import { useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../utils/clsx';
import styles from './SettingsPage.module.css';

export function SettingsPage() {
  const [theme, setTheme] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [autoScale, setAutoScale] = useState(false);

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>System Settings</h1>
        <p className={styles.subtitle}>Configure enterprise dashboard preferences and streaming behaviors.</p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Appearance</h2>
        <div className={styles.card}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingName}>Dark Mode</span>
              <span className={styles.settingDesc}>Enable dark theme for the entire dashboard.</span>
            </div>
            <div className={clsx(styles.toggle, theme && styles.toggleActive)} onClick={() => setTheme(!theme)}>
              <div className={clsx(styles.toggleThumb, theme && styles.toggleThumbActive)} />
            </div>
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingName}>Animation Quality</span>
              <span className={styles.settingDesc}>Reduce motion and visual effects for performance.</span>
            </div>
            <select className={styles.select} defaultValue="high">
              <option value="high">High (60 FPS)</option>
              <option value="medium">Medium (30 FPS)</option>
              <option value="low">Low (Minimal)</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Notifications</h2>
        <div className={styles.card}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingName}>Critical Alerts</span>
              <span className={styles.settingDesc}>Receive toast notifications for failed robotic processes.</span>
            </div>
            <div className={clsx(styles.toggle, notifications && styles.toggleActive)} onClick={() => setNotifications(!notifications)}>
              <div className={clsx(styles.toggleThumb, notifications && styles.toggleThumbActive)} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Streaming Engine</h2>
        <div className={styles.card}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingName}>Live Analytics Engine</span>
              <span className={styles.settingDesc}>Continuously compute AI insights based on streaming data.</span>
            </div>
            <div className={clsx(styles.toggle, analytics && styles.toggleActive)} onClick={() => setAnalytics(!analytics)}>
              <div className={clsx(styles.toggleThumb, analytics && styles.toggleThumbActive)} />
            </div>
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingName}>Auto-Scale Cloud Resources</span>
              <span className={styles.settingDesc}>Automatically provision cloud nodes during burst scenarios.</span>
            </div>
            <div className={clsx(styles.toggle, autoScale && styles.toggleActive)} onClick={() => setAutoScale(!autoScale)}>
              <div className={clsx(styles.toggleThumb, autoScale && styles.toggleThumbActive)} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { X, Clock, PlayCircle } from 'lucide-react';
import type { RpaRecord } from '../../../../core/models/Record';
import styles from './InspectorHeader.module.css';

interface InspectorHeaderProps {
  record: RpaRecord;
  onClose: () => void;
}

export function InspectorHeader({ record, onClose }: InspectorHeaderProps) {
  // Format timestamp
  const lastUpdated = new Date(record.lastUpdated).toLocaleTimeString();

  return (
    <div className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.titleArea}>
          <h2 className={styles.robotName}>{record.project_name}</h2>
          <span className={styles.recordId}>{record.id}</span>
        </div>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close Inspector">
          <X size={18} />
        </button>
      </div>

      <div className={styles.metaRow}>
        <div className={styles.badgeWrapper}>
          <span className={styles[`status_${record.project_status.toLowerCase()}`]}>
            <span className={styles.dot} />
            {record.project_status}
          </span>
        </div>
        <div className={styles.metaItem}>
          <PlayCircle size={12} />
          {record.automation_type}
        </div>
        <div className={styles.metaItem}>
          {record.department}
        </div>
        <div className={styles.metaItem}>
          Cloud: {record.cloud_deployment}
        </div>
      </div>

      <div className={styles.footerRow}>
        <span className={styles.timestamp}>
          <Clock size={12} /> Last updated: {lastUpdated}
        </span>
      </div>
    </div>
  );
}

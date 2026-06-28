import type { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './DataDisplay.module.css';

// --- Badge ---
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'neutral', size = 'md', className = '', ...props }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[`badge_${variant}`]} ${styles[`badge_${size}`]} ${className}`} {...props}>
      {children}
    </span>
  );
}

// --- StatusChip ---
interface StatusChipProps extends HTMLAttributes<HTMLSpanElement> {
  status: 'running' | 'completed' | 'failed' | 'paused' | 'queued';
  label?: string;
  pulsing?: boolean;
}

export function StatusChip({ status, label, pulsing = false, className = '', ...props }: StatusChipProps) {
  const isPulsing = pulsing || status === 'running';
  
  return (
    <span className={`${styles.statusChip} ${styles[`chip_${status}`]} ${className}`} {...props}>
      <span className={`${styles.dot} ${isPulsing ? styles.dotPulsing : ''}`} />
      {label || status.toUpperCase()}
    </span>
  );
}

// --- Tag ---
interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export function Tag({ children, className = '', ...props }: TagProps) {
  return (
    <span className={`${styles.tag} ${className}`} {...props}>
      {children}
    </span>
  );
}

// --- Progress ---
interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: 'brand' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
}

export function Progress({ value, max = 100, variant = 'brand', showLabel = false, className = '', ...props }: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div className={`${styles.progressContainer} ${className}`} {...props}>
      {showLabel && (
        <div className={styles.progressLabel}>
          <span>{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className={styles.progressBarWrapper}>
        <motion.div 
          className={`${styles.progressBarFill} ${styles[`progress_${variant}`]}`} 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

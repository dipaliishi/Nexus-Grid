import type { HTMLAttributes, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import styles from './Feedback.module.css';

// --- Skeleton ---
interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

export function Skeleton({ width, height, circle, className = '', ...props }: SkeletonProps) {
  return (
    <div 
      className={`${styles.skeleton} ${circle ? styles.circle : ''} ${className}`}
      style={{ width, height, ...props.style }}
      {...props}
    />
  );
}

// --- Spinner ---
interface SpinnerProps {
  size?: number;
  color?: string;
  className?: string;
}

export function Spinner({ size = 24, color = 'var(--color-accent-primary)', className = '' }: SpinnerProps) {
  return <Loader2 size={size} color={color} className={`${styles.spinner} ${className}`} />;
}

// --- EmptyState ---
interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon = <AlertCircle size={32} />, title, description, action, className = '', ...props }: EmptyStateProps) {
  return (
    <div className={`${styles.emptyState} ${className}`} {...props}>
      <div className={styles.emptyIcon}>{icon}</div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      {description && <p className={styles.emptyDescription}>{description}</p>}
      {action && <div className={styles.emptyAction}>{action}</div>}
    </div>
  );
}

// --- Toast (UI Primitive only, needs Context for global management) ---
interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'> {
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  visible: boolean;
}

export function Toast({ title, description, variant = 'info', visible, className = '', ...props }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className={`${styles.toast} ${styles[`toast_${variant}`]} ${className}`}
          role="alert"
          {...props}
        >
          <div className={styles.toastContent}>
            <h4 className={styles.toastTitle}>{title}</h4>
            {description && <p className={styles.toastDescription}>{description}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

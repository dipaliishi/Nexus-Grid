import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import styles from './Toggle.module.css';

// --- Checkbox ---
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
  label,
  className = '',
  disabled,
  checked,
  ...props
}, ref) => {
  return (
    <label className={`${styles.checkboxWrapper} ${disabled ? styles.disabled : ''} ${className}`}>
      <div className={styles.checkboxContainer}>
        <input
          type="checkbox"
          ref={ref}
          className={styles.hiddenInput}
          disabled={disabled}
          checked={checked}
          {...props}
        />
        <div className={`${styles.customCheckbox} ${checked ? styles.checked : ''}`}>
          {checked && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
              <Check size={12} strokeWidth={3} />
            </motion.div>
          )}
        </div>
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
Checkbox.displayName = 'Checkbox';

// --- Switch ---
export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(({
  label,
  className = '',
  disabled,
  checked,
  ...props
}, ref) => {
  return (
    <label className={`${styles.switchWrapper} ${disabled ? styles.disabled : ''} ${className}`}>
      <div className={styles.switchContainer}>
        <input
          type="checkbox"
          ref={ref}
          className={styles.hiddenInput}
          disabled={disabled}
          checked={checked}
          {...props}
        />
        <div className={`${styles.track} ${checked ? styles.trackChecked : ''}`}>
          <motion.div 
            className={styles.thumb}
            initial={false}
            animate={{ x: checked ? 16 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </div>
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
Switch.displayName = 'Switch';

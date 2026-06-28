import type { InputHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { Search } from 'lucide-react';
import styles from './Input.module.css';

// --- Input ---
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  leftIcon,
  rightIcon,
  error,
  className = '',
  disabled,
  ...props
}, ref) => {
  return (
    <div className={`${styles.inputWrapper} ${disabled ? styles.disabled : ''} ${error ? styles.error : ''} ${className}`}>
      {leftIcon && <span className={styles.iconLeft}>{leftIcon}</span>}
      <input
        ref={ref}
        className={styles.input}
        disabled={disabled}
        {...props}
      />
      {rightIcon && <span className={styles.iconRight}>{rightIcon}</span>}
    </div>
  );
});
Input.displayName = 'Input';

// --- SearchInput ---
interface SearchInputProps extends Omit<InputProps, 'leftIcon' | 'rightIcon'> {
  shortcut?: string; // e.g. '⌘K'
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(({
  shortcut = '⌘K',
  ...props
}, ref) => {
  const rightElement = shortcut ? <kbd className={styles.shortcut}>{shortcut}</kbd> : undefined;

  return (
    <Input
      ref={ref}
      type="text"
      leftIcon={<Search size={16} />}
      rightIcon={rightElement}
      placeholder="Search..."
      {...props}
    />
  );
});
SearchInput.displayName = 'SearchInput';

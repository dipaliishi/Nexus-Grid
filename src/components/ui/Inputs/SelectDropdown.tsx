import type { SelectHTMLAttributes, ReactNode } from 'react';
import { forwardRef, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import styles from './SelectDropdown.module.css';

// --- Select (Native wrapper) ---
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  error,
  className = '',
  children,
  disabled,
  ...props
}, ref) => {
  return (
    <div className={`${styles.selectWrapper} ${disabled ? styles.disabled : ''} ${error ? styles.error : ''} ${className}`}>
      <select ref={ref} className={styles.select} disabled={disabled} {...props}>
        {children}
      </select>
      <div className={styles.selectIcon}>
        <ChevronDown size={16} />
      </div>
    </div>
  );
});
Select.displayName = 'Select';

// --- Dropdown Menu (Custom) ---
interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  onSelect: (id: string) => void;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({ trigger, items, onSelect, align = 'left', className = '' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className={`${styles.dropdownContainer} ${className}`} ref={dropdownRef}>
      <div className={styles.triggerWrapper} onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`${styles.dropdownMenu} ${styles[`align_${align}`]}`}
          >
            {items.map(item => (
              <button
                key={item.id}
                className={styles.dropdownItem}
                disabled={item.disabled}
                onClick={() => {
                  if (!item.disabled) {
                    onSelect(item.id);
                    setIsOpen(false);
                  }
                }}
              >
                {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

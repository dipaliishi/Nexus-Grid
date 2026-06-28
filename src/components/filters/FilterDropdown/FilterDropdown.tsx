import { useState, memo, useRef, useEffect, useMemo } from 'react';
import { clsx } from '../../../utils/clsx';
import styles from './FilterDropdown.module.css';

interface FilterOption {
  value: string;
  label: string;
}

interface FilterDropdownProps {
  label: string;
  field: string;
  options: FilterOption[];
  selectedValues: string[];
  onToggle: (value: string) => void;
}

export const FilterDropdown = memo(function FilterDropdown({
  label,
  options,
  selectedValues,
  onToggle,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const hasSelections = selectedValues.length > 0;

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options;
    return options.filter(opt => opt.label.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [options, searchQuery]);

  const showSearch = options.length > 10;

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button
        className={hasSelections ? styles.triggerActive : styles.trigger}
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setSearchQuery(''); // Reset search when opening
        }}
        aria-expanded={isOpen}
      >
        <span>{label} {hasSelections ? `(${selectedValues.length})` : ''}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span className={clsx(styles.arrow, isOpen && styles.arrowOpen)}>▼</span>
        </span>
      </button>

      {isOpen && (
        <div className={styles.popover}>
          {showSearch && (
            <div className={styles.searchContainer}>
              <input
                type="text"
                placeholder="Search..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          )}
          <div className={styles.options}>
            {filteredOptions.length === 0 ? (
              <div style={{ padding: '8px 12px', fontSize: '12px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                No matches found
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selectedValues.includes(opt.value);
                return (
                  <div
                    key={opt.value}
                    className={styles.option}
                    onClick={() => onToggle(opt.value)}
                    role="checkbox"
                    aria-checked={isSelected}
                  >
                    <span className={isSelected ? styles.checkboxChecked : styles.checkbox}>
                      {isSelected ? '✓' : ''}
                    </span>
                    <span className={styles.optionLabel}>{opt.label}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
});

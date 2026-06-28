import { useState, useEffect } from 'react';
import { useDataContext } from '../../../context/data/DataContext';
import { useDebounce } from '../../../hooks/useDebounce';
import styles from './SearchInput.module.css';

export function SearchInput() {
  const { dataState, setSearch } = useDataContext();
  const [localValue, setLocalValue] = useState(dataState.searchTerm);
  const debouncedValue = useDebounce(localValue, 300);

  // Sync debounced value to context
  useEffect(() => {
    setSearch(debouncedValue);
  }, [debouncedValue, setSearch]);

  // Sync external reset
  useEffect(() => {
    if (dataState.searchTerm === '' && localValue !== '') {
      setLocalValue('');
    }
  }, [dataState.searchTerm, localValue]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          id="search-input"
          type="text"
          className={styles.input}
          placeholder="Search servers..."
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          aria-label="Search servers"
        />
        {localValue && (
          <button className={styles.clearBtn} onClick={() => setLocalValue('')} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

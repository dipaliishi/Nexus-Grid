import { memo } from 'react';
import type { FilterCriteria } from '../../../core/models/FilterCriteria';
import { hasActiveFilters } from '../../../core/models/FilterCriteria';
import styles from './ActiveFilters.module.css';

interface ActiveFiltersProps {
  filters: FilterCriteria;
  onRemove: (field: keyof FilterCriteria, value: string) => void;
  onClearAll: () => void;
}

export const ActiveFilters = memo(function ActiveFilters({
  filters,
  onRemove,
  onClearAll,
}: ActiveFiltersProps) {
  if (!hasActiveFilters(filters)) return null;

  const chips: { field: keyof FilterCriteria; value: string }[] = [];

  for (const field of Object.keys(filters) as (keyof FilterCriteria)[]) {
    for (const value of filters[field]) {
      chips.push({ field, value });
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.chips}>
        {chips.map((chip) => (
          <span key={`${chip.field}-${chip.value}`} className={styles.chip}>
            <span>{chip.value}</span>
            <span className={styles.chipRemove} onClick={() => onRemove(chip.field, chip.value)}>✕</span>
          </span>
        ))}
      </div>
      <button className={styles.clearAll} onClick={onClearAll}>Clear all</button>
    </div>
  );
});

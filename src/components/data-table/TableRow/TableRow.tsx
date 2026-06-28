import { memo } from 'react';
import type { RpaRecord } from '../../../core/models/Record';
import type { ColumnDefinition } from '../../../types/table';
import { TableCell } from '../TableCell/TableCell';
import { motion } from 'framer-motion';
import styles from './TableRow.module.css';

interface TableRowProps {
  record: RpaRecord;
  columns: ColumnDefinition<RpaRecord>[];
  isPaused: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export const TableRow = memo(function TableRow({ record, columns, isPaused, isSelected, onClick }: TableRowProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      whileHover={isPaused ? { scale: 0.995, backgroundColor: 'var(--color-bg-tertiary)' } : { scale: 0.995, backgroundColor: 'var(--color-bg-secondary)' }}
      className={`${styles.tr} ${isPaused ? styles.paused : ''} ${isSelected ? styles.selected : ''}`}
      onClick={isPaused ? onClick : undefined}
      role="row"
      aria-selected={isSelected}
    >
      {columns.map((col) => (
        <TableCell key={col.key} record={record} column={col} />
      ))}
    </motion.div>
  );
});

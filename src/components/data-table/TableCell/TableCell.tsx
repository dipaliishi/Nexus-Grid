import { memo } from 'react';
import type { RpaRecord } from '../../../core/models/Record';
import type { ColumnDefinition } from '../../../types/table';
import { formatPercentage, formatLatency, formatTimestamp, formatNumber } from '../../../utils/formatters';
import { Badge } from '../../shared/Badge/Badge';
import { statusToSeverity } from '../../../core/models/Record';
import { clsx } from '../../../utils/clsx';
import styles from './TableCell.module.css';

interface TableCellProps {
  record: RpaRecord;
  column: ColumnDefinition<RpaRecord>;
}

const DEPARTMENT_COLORS: Record<string, string> = {
  'Finance': '#355C4A', /* Deep Forest */
  'HR': '#6E8F76',      /* Sage */
  'IT': '#5C8A82',      /* Dusty Teal */
  'Operations': '#9FB67A', /* Soft Olive */
  'Legal': '#C96A4A',   /* Muted Terracotta */
};



export const TableCell = memo(function TableCell({ record, column }: TableCellProps) {
  const value = record[column.key];
  const alignClass = column.align === 'right' ? styles.alignRight : column.align === 'center' ? styles.alignCenter : styles.alignLeft;

  const renderContent = () => {
    switch (column.format) {
      case 'status':
        return (
          <Badge
            severity={statusToSeverity(value as string)}
            label={value as string}
          />
        );

      case 'percentage': {
        const numVal = value as number;
        
        let blocks = 0;
        let colorClass = '';
        if (numVal >= 80) {
          blocks = 4;
          colorClass = styles.fillHealthy;
        } else if (numVal >= 50) {
          blocks = 3;
          colorClass = styles.fillWarning;
        } else {
          blocks = 1;
          colorClass = styles.fillCritical;
        }

        return (
          <div className={styles.confidenceWrapper}>
            <div className={styles.confidenceBlocks}>
              {[0, 1, 2, 3, 4].map(idx => (
                <div 
                  key={idx} 
                  className={clsx(styles.confidenceBlock, idx < blocks ? colorClass : styles.blockEmpty)} 
                />
              ))}
            </div>
            <span className={styles.metricValue}>{formatPercentage(numVal)}</span>
          </div>
        );
      }

      case 'latency':
        return <span className={styles.mono}>{formatLatency(value as number)}</span>;

      case 'timestamp':
        return <span className={styles.mono}>{formatTimestamp(value as number)}</span>;

      case 'number':
        return <span className={styles.mono}>{formatNumber(value as number)}</span>;

      case 'currency':
        return <span className={styles.mono}>${formatNumber(value as number)}</span>;

      case 'department':
        return (
          <span className={styles.regionTag}>
            <span
              className={styles.regionDot}
              style={{ background: DEPARTMENT_COLORS[value as string] ?? 'var(--color-text-muted)' }}
            />
            {value as string}
          </span>
        );

      default:
        return <span>{String(value ?? '')}</span>;
    }
  };

  return (
    <div className={clsx(styles.cell, alignClass)} style={{ width: column.width }}>
      {renderContent()}
    </div>
  );
});

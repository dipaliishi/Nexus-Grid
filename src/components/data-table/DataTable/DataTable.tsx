import { useRef, useEffect } from 'react';
import { useDataContext } from '../../../context/data/DataContext';
import { useStreamContext } from '../../../context/stream/StreamContext';
import { useInspectorContext } from '../../../features/inspector/context/InspectorContext';
import { TABLE_COLUMNS } from '../../../constants/columns';
import { TableHeader } from '../TableHeader/TableHeader';
import { TableRow } from '../TableRow/TableRow';
import { TableEmpty } from '../TableEmpty/TableEmpty';
import { useVirtualization } from '../../../hooks/useVirtualization';
import { useElementSize } from '../../../hooks/useElementSize';
import styles from './DataTable.module.css';

const ROW_HEIGHT = 44; // Matches Enterprise density

/**
 * DataTable — Virtualized DataGrid replacing standard HTML table.
 * Uses CSS absolute positioning for DOM recycling.
 */
export function DataTable() {
  const { processedRecords } = useDataContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const { height: containerHeight } = useElementSize(containerRef);

  const { virtualState, onScroll } = useVirtualization({
    itemCount: processedRecords.length,
    itemHeight: ROW_HEIGHT,
    containerHeight,
    overscanCount: 10,
  });

  const { startIndex, endIndex, totalHeight, offsetY } = virtualState;
  const visibleRows = processedRecords.slice(startIndex, endIndex + 1);

  const { state } = useStreamContext();
  const { selectedRecordId, selectRecord, selectNextRecord, selectPrevRecord, closeInspector } = useInspectorContext();
  const isPaused = state.status === 'paused';

  useEffect(() => {
    if (!isPaused) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectNextRecord();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectPrevRecord();
      } else if (e.key === 'Escape') {
        closeInspector();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, selectNextRecord, selectPrevRecord, closeInspector]);

  return (
    <div className={styles.tableContainer} id="data-table" role="grid" aria-label="Automation Executions">
      {/* Grid Header (Fixed) */}
      <div className={styles.gridHeader}>
        <TableHeader columns={TABLE_COLUMNS} />
      </div>

      {/* Virtualized Body */}
      <div 
        className={styles.virtualScrollContainer} 
        ref={containerRef}
        onScroll={onScroll}
      >
        {processedRecords.length > 0 ? (
          <div className={styles.virtualScrollInner} style={{ height: totalHeight }}>
            <div 
              className={styles.virtualScrollContent}
              style={{ transform: `translateY(${offsetY}px)` }}
            >
              {visibleRows.map((row) => (
                <div key={row.id} className={styles.virtualRow} style={{ height: ROW_HEIGHT }}>
                  <TableRow 
                    record={row} 
                    columns={TABLE_COLUMNS} 
                    isPaused={isPaused}
                    isSelected={selectedRecordId === row.id}
                    onClick={() => selectRecord(row.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.emptyContainer}>
            <TableEmpty />
          </div>
        )}
      </div>
    </div>
  );
}

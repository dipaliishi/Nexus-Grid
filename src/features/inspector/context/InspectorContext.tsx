import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useStreamContext } from '../../../context/stream/StreamContext';

interface InspectorContextValue {
  selectedRecordId: string | null;
  isInspectorOpen: boolean;
  selectRecord: (id: string) => void;
  selectNextRecord: () => void;
  selectPrevRecord: () => void;
  closeInspector: () => void;
}

const InspectorContext = createContext<InspectorContextValue | undefined>(undefined);

export function InspectorProvider({ children }: { children: ReactNode }) {
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const { state } = useStreamContext();

  // Close inspector when stream is running
  useEffect(() => {
    if (state.status === 'running') {
      setIsInspectorOpen(false);
      setSelectedRecordId(null);
    }
  }, [state.status]);

  const selectRecord = (id: string) => {
    if (state.status === 'paused') {
      setSelectedRecordId(id);
      setIsInspectorOpen(true);
    }
  };

  const selectNextRecord = () => {
    if (state.status === 'paused' && state.records.length > 0) {
      if (!selectedRecordId) {
        selectRecord(state.records[0].id);
        return;
      }
      const currentIndex = state.records.findIndex(r => r.id === selectedRecordId);
      if (currentIndex >= 0 && currentIndex < state.records.length - 1) {
        selectRecord(state.records[currentIndex + 1].id);
      }
    }
  };

  const selectPrevRecord = () => {
    if (state.status === 'paused' && state.records.length > 0) {
      if (!selectedRecordId) {
        selectRecord(state.records[0].id);
        return;
      }
      const currentIndex = state.records.findIndex(r => r.id === selectedRecordId);
      if (currentIndex > 0) {
        selectRecord(state.records[currentIndex - 1].id);
      }
    }
  };

  const closeInspector = () => {
    setIsInspectorOpen(false);
    setSelectedRecordId(null);
  };

  return (
    <InspectorContext.Provider value={{ selectedRecordId, isInspectorOpen, selectRecord, selectNextRecord, selectPrevRecord, closeInspector }}>
      {children}
    </InspectorContext.Provider>
  );
}

export function useInspectorContext() {
  const context = useContext(InspectorContext);
  if (context === undefined) {
    throw new Error('useInspectorContext must be used within an InspectorProvider');
  }
  return context;
}

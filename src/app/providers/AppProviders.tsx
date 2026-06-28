import type { ReactNode } from 'react';
import { StreamProvider } from '../../context/stream/StreamContext';
import { DataProvider } from '../../context/data/DataContext';
import { UiProvider } from '../../context/ui/UiContext';
import { InspectorProvider } from '../../features/inspector/context/InspectorContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <UiProvider>
      <StreamProvider>
        <InspectorProvider>
          <DataProvider>
            {children}
          </DataProvider>
        </InspectorProvider>
      </StreamProvider>
    </UiProvider>
  );
}

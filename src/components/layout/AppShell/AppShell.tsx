import type { ReactNode } from 'react';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';
import { RightPanel } from '../RightPanel/RightPanel';
import { BottomBar } from '../BottomBar/BottomBar';
import { PerformanceMonitor } from '../../dashboard/PerformanceMonitor/PerformanceMonitor';
import { InspectorPanel } from '../../../features/inspector/components/InspectorPanel/InspectorPanel';
import styles from './AppShell.module.css';

interface AppShellProps {
  children: ReactNode;
  currentView?: string;
  setCurrentView?: (view: string) => void;
}

import { CopilotPanel } from '../../../features/copilot/CopilotPanel';

export function AppShell({ children, currentView = 'Overview', setCurrentView }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <Header />
      <div className={styles.body}>
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        <main className={styles.mainCanvas} id="main-content">
          <div className={styles.innerSurface}>
            {children}
          </div>
        </main>
        <RightPanel />
        <InspectorPanel />
        <CopilotPanel />
      </div>
      <BottomBar />
      <PerformanceMonitor />
    </div>
  );
}

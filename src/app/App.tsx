import { useState } from 'react';
import { AppProviders } from './providers/AppProviders';
import { AppShell } from '../components/layout/AppShell/AppShell';
import { KpiBar } from '../components/dashboard/KpiBar/KpiBar';
import { CommandToolbar } from '../components/layout/CommandToolbar/CommandToolbar';
import { DataTable } from '../components/data-table/DataTable/DataTable';
import { AnalyticsOverlay } from '../features/analytics/AnalyticsOverlay';
import { PremiumBackground } from '../components/layout/PremiumBackground/PremiumBackground';
import { AutomationPage } from '../pages/AutomationPage/AutomationPage';
import { ScenariosPage } from '../pages/ScenariosPage/ScenariosPage';
import { DataSourcesPage } from '../pages/DataSourcesPage/DataSourcesPage';
import { PerformancePage } from '../pages/PerformancePage/PerformancePage';
import { SettingsPage } from '../pages/SettingsPage/SettingsPage';
import { ErrorBoundary } from '../components/layout/ErrorBoundary/ErrorBoundary';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './App.module.css';

export function App() {
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [currentView, setCurrentView] = useState('Overview');

  return (
    <AppProviders>
      <div className={styles.app}>
        <PremiumBackground />
        <AppShell currentView={currentView} setCurrentView={setCurrentView}>
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              {currentView === 'Overview' && (
                <motion.div
                  key="Overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={styles.pageContent}
                >
                  <KpiBar />
                  <CommandToolbar onToggleAnalytics={() => setIsAnalyticsOpen(true)} />
                  <DataTable />
                </motion.div>
              )}
              
              {currentView === 'Automation' && <AutomationPage key="Automation" />}
              {currentView === 'Scenarios' && <ScenariosPage key="Scenarios" />}
              {currentView === 'Data Sources' && <DataSourcesPage key="DataSources" />}
              {currentView === 'Performance' && <PerformancePage key="Performance" />}
              {currentView === 'Settings' && <SettingsPage key="Settings" />}
            </AnimatePresence>
          </ErrorBoundary>
        </AppShell>
        
        <AnalyticsOverlay 
          isOpen={isAnalyticsOpen} 
          onClose={() => setIsAnalyticsOpen(false)} 
        />
      </div>
    </AppProviders>
  );
}

import { useUiContext } from '../../../context/ui/UiContext';
import { Cpu, Zap, Settings, Database, Activity, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from '../../../utils/clsx';
import { Tooltip } from '../../ui/DataDisplay/TooltipAvatar';
import styles from './Sidebar.module.css';

interface SidebarProps {
  currentView?: string;
  setCurrentView?: (view: string) => void;
}

const NAV_GROUPS = [
  {
    label: 'Core',
    items: [
      { icon: LayoutDashboard, label: 'Overview' },
      { icon: Cpu, label: 'Automation' },
    ]
  },
  {
    label: 'Engine',
    items: [
      { icon: Zap, label: 'Scenarios' },
      { icon: Database, label: 'Data Sources' },
      { icon: Activity, label: 'Performance' },
    ]
  },
  {
    label: 'System',
    items: [
      { icon: Settings, label: 'Settings' },
    ]
  }
];

export function Sidebar({ currentView = 'Overview', setCurrentView }: SidebarProps) {
  const { uiState } = useUiContext();

  return (
    <motion.aside 
      className={clsx(styles.sidebar, !uiState.sidebarOpen && styles.collapsed)} 
      id="app-sidebar"
      initial={false}
      animate={{ width: uiState.sidebarOpen ? 260 : 72 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
    >
      <div className={styles.sidebarGlass} />
      <nav className={styles.nav}>
        {NAV_GROUPS.map((group, groupIdx) => (
          <div key={groupIdx} className={styles.navGroup}>
            {uiState.sidebarOpen && (
              <motion.div 
                className={styles.groupLabel}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {group.label}
              </motion.div>
            )}
            
            {group.items.map((item, index) => {
              const Icon = item.icon;
              const isActive = currentView === item.label;
              const link = (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 0.98, backgroundColor: 'var(--color-bg-secondary)', x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className={clsx(styles.navItem, isActive && styles.active)}
                  onClick={(e) => {
                    e.preventDefault();
                    if (setCurrentView) setCurrentView(item.label);
                  }}
                >
                  <span className={styles.icon}>
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                  </span>
                  
                  <AnimatePresence mode="wait">
                    {uiState.sidebarOpen && (
                      <motion.span 
                        className={styles.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="sidebarActiveIndicator"
                      className={styles.activeIndicator}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </motion.a>
              );

              return !uiState.sidebarOpen ? (
                <Tooltip key={index} content={item.label} position="right">
                  {link}
                </Tooltip>
              ) : link;
            })}
          </div>
        ))}
      </nav>
    </motion.aside>
  );
}

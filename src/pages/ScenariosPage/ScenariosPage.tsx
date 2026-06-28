import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStreamContext } from '../../context/stream/StreamContext';
import type { SimulationMode } from '../../core/models/SimulationProfile';
import { clsx } from '../../utils/clsx';
import styles from './ScenariosPage.module.css';

const SCENARIOS = [
  { id: '1', label: 'Normal Traffic', value: 'normal' as SimulationMode, icon: '🌊', health: 'healthy', status: 'available', lastRun: '2 mins ago' },
  { id: '2', label: 'Burst Traffic', value: 'burst' as SimulationMode, icon: '⚡', health: 'warning', status: 'available', lastRun: '1 hour ago' },
  { id: '3', label: 'Failure Storm', value: 'storm' as SimulationMode, icon: '🌪', health: 'critical', status: 'available', lastRun: 'Yesterday' },
  { id: '4', label: 'Disaster Recovery', value: 'normal' as SimulationMode, icon: '🛡️', health: 'healthy', status: 'coming_soon', lastRun: 'N/A' },
  { id: '5', label: 'AI Surge', value: 'normal' as SimulationMode, icon: '🧠', health: 'healthy', status: 'coming_soon', lastRun: 'N/A' },
];

export function ScenariosPage() {
  const { state, setProfile } = useStreamContext();
  const activeMode = state.profile.mode;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const handleSelect = (mode: SimulationMode) => {
    setProfile(mode);
  };

  const filteredScenarios = SCENARIOS.filter(s => {
    const matchesSearch = s.label.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || s.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Scenario Management Center</h1>
        <p className={styles.subtitle}>Simulate different enterprise loads and test system resilience.</p>
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Total Scenarios</span>
          <span className={styles.kpiValue}>5</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Active Now</span>
          <span className={styles.kpiValue}>1</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Failed Scenarios</span>
          <span className={styles.kpiValue}>0</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Success Rate</span>
          <span className={styles.kpiValue} style={{ color: 'var(--color-healthy)' }}>100%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Avg Runtime</span>
          <span className={styles.kpiValue}>45m</span>
        </div>
      </div>

      <div className={styles.controls}>
        <input 
          type="text" 
          placeholder="Search scenarios..." 
          className={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className={styles.filterSelect}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="coming_soon">Coming Soon</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Scenario Name</th>
              <th>Health</th>
              <th>Status</th>
              <th>Last Execution</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredScenarios.map(scenario => (
              <tr key={scenario.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '18px' }}>{scenario.icon}</span>
                    <span style={{ fontWeight: 500 }}>{scenario.label}</span>
                  </div>
                </td>
                <td>
                  <span className={clsx(styles.healthIndicator, 
                    scenario.health === 'healthy' && styles.healthHealthy,
                    scenario.health === 'warning' && styles.healthWarning,
                    scenario.health === 'critical' && styles.healthCritical
                  )}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'currentColor' }} />
                    {scenario.health}
                  </span>
                </td>
                <td>
                  {scenario.status === 'coming_soon' ? 'Coming in v2.0' : (activeMode === scenario.value ? 'Active' : 'Available')}
                </td>
                <td>{scenario.lastRun}</td>
                <td>
                  <button 
                    className={styles.actionBtn}
                    disabled={scenario.status === 'coming_soon'}
                    onClick={() => handleSelect(scenario.value)}
                  >
                    {activeMode === scenario.value ? 'Running' : 'Trigger'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

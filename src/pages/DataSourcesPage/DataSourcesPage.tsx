import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useStreamContext } from '../../context/stream/StreamContext';
import { clsx } from '../../utils/clsx';
import styles from './DataSourcesPage.module.css';

ChartJS.register(ArcElement, ChartTooltip, Legend);

const MOCK_SOURCES = [
  { id: '1', name: 'Primary CSV Stream', type: 'CSV', status: 'active', lastSync: 'Just now', volume: '50k rows', health: '100%' },
  { id: '2', name: 'Legacy HR Database', type: 'SQL', status: 'syncing', lastSync: '2 mins ago', volume: '1.2M rows', health: '98%' },
  { id: '3', name: 'Cloud CRM API', type: 'REST', status: 'active', lastSync: '10 secs ago', volume: '25k rows', health: '99.9%' },
  { id: '4', name: 'External Partner Feed', type: 'Webhook', status: 'error', lastSync: '2 hours ago', volume: '5k rows', health: '0%' },
];

export function DataSourcesPage() {
  const { state } = useStreamContext();
  const records = state.records;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredSources = MOCK_SOURCES.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || s.status === filter;
    return matchesSearch && matchesFilter;
  });

  const countryData = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach(r => {
      counts[r.country] = (counts[r.country] || 0) + 1;
    });
    
    return {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: [
            'rgba(0, 240, 255, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: 'var(--color-bg-primary)',
          borderWidth: 2,
        }
      ]
    };
  }, [records]);

  const industryData = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach(r => {
      counts[r.industry] = (counts[r.industry] || 0) + 1;
    });
    
    return {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: [
            'rgba(139, 92, 246, 0.8)',
            'rgba(236, 72, 153, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(59, 130, 246, 0.8)',
          ],
          borderColor: 'var(--color-bg-primary)',
          borderWidth: 2,
        }
      ]
    };
  }, [records]);

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: { color: '#888' }
      },
      tooltip: {
        backgroundColor: 'rgba(11, 17, 32, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      }
    },
    cutout: '70%',
  };

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Data Sources</h1>
        <p className={styles.subtitle}>Ingestion statistics and dataset distribution.</p>
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Total Records Processed</span>
          <span className={styles.kpiValue}>{state.stats.totalRawEvents.toLocaleString()}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Current Dataset Size</span>
          <span className={styles.kpiValue}>{records.length.toLocaleString()}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Stream Health</span>
          <span className={styles.kpiValue} style={{ color: 'var(--color-healthy)' }}>99.9%</span>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Country Distribution</h2>
          <div className={styles.chartContainer}>
            <Doughnut data={countryData} options={doughnutOptions} />
          </div>
        </div>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Industry Distribution</h2>
          <div className={styles.chartContainer}>
            <Doughnut data={industryData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        <input 
          type="text" 
          placeholder="Search data sources..." 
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
          <option value="active">Active</option>
          <option value="syncing">Syncing</option>
          <option value="error">Error</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Source Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Data Volume</th>
              <th>Health Score</th>
              <th>Last Sync</th>
            </tr>
          </thead>
          <tbody>
            {filteredSources.map(source => (
              <tr key={source.id}>
                <td style={{ fontWeight: 500 }}>{source.name}</td>
                <td>{source.type}</td>
                <td>
                  <span className={clsx(styles.statusIndicator, 
                    source.status === 'active' && styles.statusActive,
                    source.status === 'syncing' && styles.statusSyncing,
                    source.status === 'error' && styles.statusError
                  )}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'currentColor' }} />
                    {source.status}
                  </span>
                </td>
                <td>{source.volume}</td>
                <td>
                  <span style={{ color: source.status === 'error' ? 'var(--color-critical)' : 'var(--color-healthy)' }}>
                    {source.health}
                  </span>
                </td>
                <td>{source.lastSync}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

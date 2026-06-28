import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useStreamContext } from '../../context/stream/StreamContext';
import styles from './AutomationPage.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, ChartTooltip, Legend);

export function AutomationPage() {
  const { state } = useStreamContext();
  const records = state.records;

  const { running, failed, queued, completed } = useMemo(() => {
    let r = 0, f = 0, q = 0, c = 0;
    records.forEach(rec => {
      const status = rec.project_status?.toLowerCase();
      if (status === 'running') r++;
      else if (status === 'failed') f++;
      else if (status === 'queued') q++;
      else if (status === 'completed') c++;
    });
    return { running: r, failed: f, queued: q, completed: c };
  }, [records]);

  const topProjects = useMemo(() => {
    return [...records]
      .sort((a, b) => b.annual_savings_usd - a.annual_savings_usd)
      .slice(0, 5);
  }, [records]);

  const departmentData = useMemo(() => {
    const deptCounts: Record<string, number> = {};
    records.forEach(r => {
      deptCounts[r.department] = (deptCounts[r.department] || 0) + 1;
    });
    const labels = Object.keys(deptCounts);
    const data = Object.values(deptCounts);
    return {
      labels,
      datasets: [
        {
          label: 'Active Robots',
          data,
          backgroundColor: 'rgba(0, 240, 255, 0.6)',
          borderColor: 'rgba(0, 240, 255, 1)',
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };
  }, [records]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(11, 17, 32, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { precision: 0 }
      },
      x: {
        grid: { display: false }
      }
    }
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
        <h1 className={styles.title}>Automation Fleet</h1>
        <p className={styles.subtitle}>Real-time status of all deployed robotic processes.</p>
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Running</span>
          <span className={`${styles.kpiValue} ${styles.kpiHealthy}`}>{running}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Failed</span>
          <span className={`${styles.kpiValue} ${styles.kpiCritical}`}>{failed}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Queued</span>
          <span className={`${styles.kpiValue} ${styles.kpiInfo}`}>{queued}</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Completed</span>
          <span className={`${styles.kpiValue}`}>{completed}</span>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Department Coverage</h2>
          <div className={styles.chartContainer}>
            <Bar data={departmentData} options={chartOptions} />
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Top Projects by Savings</h2>
          <div className={styles.list}>
            {topProjects.map(p => (
              <div key={p.id} className={styles.listItem}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemName}>{p.project_name}</span>
                  <span className={styles.itemDept}>{p.department}</span>
                </div>
                <span className={styles.itemValue}>
                  ${(p.annual_savings_usd / 1000).toFixed(1)}k
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

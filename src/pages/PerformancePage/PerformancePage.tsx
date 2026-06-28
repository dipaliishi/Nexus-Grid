import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Filler,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useStreamContext } from '../../context/stream/StreamContext';
import styles from './PerformancePage.module.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, ChartTooltip, Filler, Legend);

export function PerformancePage() {
  const { state } = useStreamContext();
  const [history, setHistory] = useState<{ time: string; throughput: number; cpu: number; memory: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toLocaleTimeString([], { hour12: false });
      
      // Calculate active metrics
      const throughput = state.status === 'running' 
        ? Math.floor(1000 / state.profile.tickRateMs) * state.profile.batchSize
        : 0;
      
      // Simulate CPU and Memory based on throughput
      const cpuBase = state.status === 'running' ? (throughput > 100 ? 75 : 45) : 12;
      const cpuJitter = Math.random() * 15 - 7.5;
      
      const memoryBase = state.status === 'running' ? (throughput > 100 ? 68 : 55) : 30;
      const memoryJitter = Math.random() * 5;

      setHistory(prev => {
        const next = [...prev, {
          time: now,
          throughput,
          cpu: Math.max(0, Math.min(100, cpuBase + cpuJitter)),
          memory: Math.max(0, Math.min(100, memoryBase + memoryJitter))
        }];
        if (next.length > 30) next.shift(); // Keep last 30 data points
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.status, state.profile]);

  const throughputData = {
    labels: history.map(h => h.time),
    datasets: [{
      label: 'Updates/sec',
      data: history.map(h => h.throughput),
      borderColor: '#00f0ff',
      backgroundColor: 'rgba(0, 240, 255, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
    }]
  };

  const resourceData = {
    labels: history.map(h => h.time),
    datasets: [
      {
        label: 'CPU %',
        data: history.map(h => h.cpu),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
      {
        label: 'Memory %',
        data: history.map(h => h.memory),
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 },
    plugins: {
      legend: { position: 'top' as const, labels: { color: '#888' } },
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
        ticks: { color: '#888' }
      },
      x: {
        grid: { display: false },
        ticks: { maxTicksLimit: 10, color: '#888' }
      }
    }
  };

  const currentCpu = history[history.length - 1]?.cpu.toFixed(1) || '0.0';
  const currentMem = history[history.length - 1]?.memory.toFixed(1) || '0.0';
  const currentThroughput = history[history.length - 1]?.throughput || 0;
  
  // Calculate success rate dynamically from the active buffer
  const bufferTotal = state.records.length || 1;
  const errors = state.records.filter(r => 
    r.project_status?.toLowerCase() === 'failed' || 
    r.project_status?.toLowerCase() === 'error'
  ).length;
  const successRate = (((bufferTotal - errors) / bufferTotal) * 100).toFixed(2);

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>System Performance</h1>
        <p className={styles.subtitle}>Real-time telemetry and execution throughput.</p>
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Current Throughput</span>
          <span className={styles.kpiValue} style={{ color: '#00f0ff' }}>{currentThroughput}/s</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>CPU Utilization</span>
          <span className={styles.kpiValue} style={{ color: '#f59e0b' }}>{currentCpu}%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Memory Usage</span>
          <span className={styles.kpiValue} style={{ color: '#8b5cf6' }}>{currentMem}%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Success Rate</span>
          <span className={styles.kpiValue} style={{ color: Number(successRate) > 90 ? 'var(--color-healthy)' : 'var(--color-critical)' }}>{successRate}%</span>
        </div>
      </div>

      <div className={styles.chartGrid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Execution Throughput</h2>
          <div className={styles.chartContainer}>
            <Line data={throughputData} options={chartOptions} />
          </div>
        </div>

        <div className={styles.chartRow}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Resource Utilization</h2>
            <div className={styles.chartContainer}>
              <Line data={resourceData} options={{...chartOptions, scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, max: 100 } } }} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

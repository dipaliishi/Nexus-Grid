import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut, Pie, PolarArea, Radar } from 'react-chartjs-2';
import type { RpaRecord } from '../../core/models/Record';
import styles from './AnalyticsOverlay.module.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Global Chart configuration for dark theme
ChartJS.defaults.color = '#8A99A8';
ChartJS.defaults.font.family = 'Inter, sans-serif';
ChartJS.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';
ChartJS.defaults.plugins.tooltip.backgroundColor = 'rgba(10, 14, 26, 0.9)';
ChartJS.defaults.plugins.tooltip.titleColor = '#FFFFFF';
ChartJS.defaults.plugins.tooltip.bodyColor = '#8A99A8';
ChartJS.defaults.plugins.tooltip.borderColor = 'rgba(255, 255, 255, 0.1)';
ChartJS.defaults.plugins.tooltip.borderWidth = 1;
ChartJS.defaults.plugins.tooltip.padding = 12;

interface ChartsProps {
  records: RpaRecord[];
}

const BRAND_COLORS = [
  '#00f0ff', // Cyan
  '#7000ff', // Purple
  '#ff0055', // Pink
  '#00ff88', // Green
  '#ffaa00', // Orange
  '#4400ff', // Deep Blue
  '#ff00aa', // Magenta
];

export function AnalyticsCharts({ records }: ChartsProps) {
  // 1. Project Status Distribution (Doughnut)
  const statusData = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach(r => {
      const s = r.project_status || 'Unknown';
      counts[s] = (counts[s] || 0) + 1;
    });
    return {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts),
        backgroundColor: BRAND_COLORS,
        borderWidth: 0,
        hoverOffset: 4,
      }]
    };
  }, [records]);

  // 2. Department Distribution (Bar)
  const deptData = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach(r => {
      const d = r.department || 'Unknown';
      counts[d] = (counts[d] || 0) + 1;
    });
    return {
      labels: Object.keys(counts),
      datasets: [{
        label: 'Projects',
        data: Object.values(counts),
        backgroundColor: '#7000ff',
        borderRadius: 4,
      }]
    };
  }, [records]);

  // 3. Industry Distribution (Polar Area)
  const industryData = useMemo(() => {
    const counts: Record<string, number> = {};
    records.forEach(r => {
      const i = r.industry || 'Unknown';
      counts[i] = (counts[i] || 0) + 1;
    });
    return {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts),
        backgroundColor: BRAND_COLORS.map(c => `${c}80`), // 50% opacity
        borderColor: BRAND_COLORS,
        borderWidth: 1,
      }]
    };
  }, [records]);

  // 4. ROI Analysis (Line)
  const roiData = useMemo(() => {
    const sorted = [...records].sort((a, b) => (a.roi_percent || 0) - (b.roi_percent || 0));
    return {
      labels: sorted.map((_, i) => `P${i+1}`),
      datasets: [{
        label: 'ROI %',
        data: sorted.map(r => r.roi_percent || 0),
        borderColor: '#00f0ff',
        backgroundColor: 'rgba(0, 240, 255, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      }]
    };
  }, [records]);

  // 5. Savings by Department (Horizontal Bar)
  const savingsByDept = useMemo(() => {
    const totals: Record<string, number> = {};
    records.forEach(r => {
      const d = r.department || 'Unknown';
      totals[d] = (totals[d] || 0) + (r.annual_savings_usd || 0);
    });
    return {
      labels: Object.keys(totals),
      datasets: [{
        label: 'Savings (USD)',
        data: Object.values(totals),
        backgroundColor: '#00ff88',
        borderRadius: 4,
      }]
    };
  }, [records]);

  // 6. AI Adoption (Pie)
  const aiData = useMemo(() => {
    const counts = { Yes: 0, No: 0 };
    records.forEach(r => {
      if ((r.ai_enabled || '').toLowerCase() === 'yes') counts.Yes++;
      else counts.No++;
    });
    return {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts),
        backgroundColor: ['#ff00aa', 'rgba(255, 255, 255, 0.1)'],
        borderWidth: 0,
      }]
    };
  }, [records]);

  // 7. Cloud Deployment Adoption (Pie)
  const cloudData = useMemo(() => {
    const counts = { Yes: 0, No: 0 };
    records.forEach(r => {
      if ((r.cloud_deployment || '').toLowerCase() === 'yes') counts.Yes++;
      else counts.No++;
    });
    return {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts),
        backgroundColor: ['#00f0ff', 'rgba(255, 255, 255, 0.1)'],
        borderWidth: 0,
      }]
    };
  }, [records]);

  // 8. Top Projects by Savings (Bar)
  const topProjectsData = useMemo(() => {
    const sorted = [...records].sort((a, b) => (b.annual_savings_usd || 0) - (a.annual_savings_usd || 0)).slice(0, 10);
    return {
      labels: sorted.map(r => r.project_name.substring(0, 15) + '...'),
      datasets: [{
        label: 'Savings (USD)',
        data: sorted.map(r => r.annual_savings_usd || 0),
        backgroundColor: '#ffaa00',
        borderRadius: 4,
      }]
    };
  }, [records]);

  // 9. Robots Deployed by Department (Radar)
  const robotsByDept = useMemo(() => {
    const totals: Record<string, number> = {};
    records.forEach(r => {
      const d = r.department || 'Unknown';
      totals[d] = (totals[d] || 0) + (r.robots_deployed || 0);
    });
    return {
      labels: Object.keys(totals),
      datasets: [{
        label: 'Robots Deployed',
        data: Object.values(totals),
        backgroundColor: 'rgba(112, 0, 255, 0.2)',
        borderColor: '#7000ff',
        pointBackgroundColor: '#7000ff',
        borderWidth: 2,
      }]
    };
  }, [records]);

  // 10. Employee Hours Saved (Bar)
  const hoursData = useMemo(() => {
    const sorted = [...records].sort((a, b) => (b.employee_hours_saved || 0) - (a.employee_hours_saved || 0)).slice(0, 10);
    return {
      labels: sorted.map(r => r.project_name.substring(0, 15) + '...'),
      datasets: [{
        label: 'Hours Saved',
        data: sorted.map(r => r.employee_hours_saved || 0),
        backgroundColor: '#ff0055',
        borderRadius: 4,
      }]
    };
  }, [records]);

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const, labels: { boxWidth: 12 } }
    }
  };

  const noLegendOptions = { ...commonOptions, plugins: { legend: { display: false } } };
  
  const horizontalBarOptions = { 
    ...noLegendOptions, 
    indexAxis: 'y' as const,
  };

  return (
    <div className={styles.chartsGrid}>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Project Status Distribution</h3>
        <div className={styles.chartContainer}><Doughnut data={statusData} options={{...commonOptions, cutout: '70%'}} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Department Distribution</h3>
        <div className={styles.chartContainer}><Bar data={deptData} options={noLegendOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Industry Distribution</h3>
        <div className={styles.chartContainer}><PolarArea data={industryData} options={commonOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>ROI Analysis</h3>
        <div className={styles.chartContainer}><Line data={roiData} options={noLegendOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Savings by Department</h3>
        <div className={styles.chartContainer}><Bar data={savingsByDept} options={horizontalBarOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Top Projects by Savings</h3>
        <div className={styles.chartContainer}><Bar data={topProjectsData} options={noLegendOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Robots Deployed by Department</h3>
        <div className={styles.chartContainer}><Radar data={robotsByDept} options={noLegendOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Top Projects by Hours Saved</h3>
        <div className={styles.chartContainer}><Bar data={hoursData} options={noLegendOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>AI Adoption</h3>
        <div className={styles.chartContainer}><Pie data={aiData} options={commonOptions} /></div>
      </div>
      <div className={styles.chartCard}>
        <h3 className={styles.chartCardTitle}>Cloud Deployment Adoption</h3>
        <div className={styles.chartContainer}><Pie data={cloudData} options={commonOptions} /></div>
      </div>
    </div>
  );
}

import { useDerivedKPIs } from '../../../hooks/useDerivedKPIs';
import { KpiCard } from '../KpiCard/KpiCard';
import {
  formatPercentage,
  formatCurrencyCompact,
  formatCompact,
} from '../../../utils/formatters';
import { DollarSign, TrendingUp, Clock } from 'lucide-react';
import styles from './KpiBar.module.css';
import { AutomationHealthGauge } from '../AutomationHealthGauge/AutomationHealthGauge';
import { SavingsTrendChart } from '../SavingsTrendChart/SavingsTrendChart';

export function KpiBar() {
  const kpis = useDerivedKPIs();

  return (
    <div className={styles.kpiBar} id="hero-widgets">
      <div className={styles.widgetWrapper}>
        <AutomationHealthGauge />
      </div>
      <div className={styles.widgetWrapper}>
        <SavingsTrendChart />
      </div>
      <div className={styles.widgetWrapper}>
        <KpiCard 
          label="Total Savings (USD)" 
          value={formatCurrencyCompact(kpis.totalSavings)} 
          icon={<DollarSign size={20} />} 
          color="healthy"
          trend="up"
          delta="+$1.2M/mo"
          subtext="vs last quarter"
        />
        <KpiCard 
          label="Avg ROI" 
          value={formatPercentage(kpis.avgRoi)} 
          icon={<TrendingUp size={20} />} 
          color="accent"
          trend="up"
          delta="+12%"
          subtext="industry avg: 140%"
        />
        <KpiCard 
          label="Hours Saved" 
          value={formatCompact(kpis.totalHoursSaved)} 
          icon={<Clock size={20} />} 
          color="info"
          trend="neutral"
          delta="Active"
          subtext="operational capacity"
        />
      </div>
    </div>
  );
}

import { memo } from 'react';
import { motion } from 'framer-motion';
import { clsx } from '../../../utils/clsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import styles from './KpiCard.module.css';

type KpiColor = 'healthy' | 'critical' | 'warning' | 'info' | 'accent';

interface KpiCardProps {
  label: string;
  value: string;
  icon: string | React.ReactNode;
  color: KpiColor;
  subtext?: string;
  trend?: 'up' | 'down' | 'neutral';
  delta?: string;
  sparklineData?: number[];
}

export const KpiCard = memo(function KpiCard({ 
  label, 
  value, 
  icon, 
  color, 
  subtext,
  trend = 'neutral',
  delta,
  sparklineData = [30, 40, 35, 50, 49, 60, 70, 91, 125]
}: KpiCardProps) {
  
  // Calculate a simple SVG path for the sparkline
  const max = Math.max(...sparklineData);
  const min = Math.min(...sparklineData);
  const range = max - min || 1;
  const path = sparklineData.map((d, i) => {
    const x = (i / (sparklineData.length - 1)) * 100;
    const y = 100 - ((d - min) / range) * 100;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const areaPath = `${path} L 100 100 L 0 100 Z`;

  return (
    <motion.div 
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(44, 42, 40, 0.12)' }}
      className={clsx(styles.card, styles[color])}
    >
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <div className={styles.iconWrapper}>{icon}</div>
      </div>
      
      <div className={styles.body}>
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={value}
          className={styles.value}
        >
          {value}
        </motion.span>
      </div>

      <div className={styles.footer}>
        <svg className={styles.sparkline} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`gradient-${label.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            d={areaPath} 
            fill={`url(#gradient-${label.replace(/\s+/g, '')})`} 
          />
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            d={path} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className={styles.contextArea}>
          {delta && (
            <span className={clsx(styles.delta, styles[`trend_${trend}`])}>
              {trend === 'up' && <TrendingUp size={12} />}
              {trend === 'down' && <TrendingDown size={12} />}
              {trend === 'neutral' && <Minus size={12} />}
              {delta}
            </span>
          )}
          {subtext && <span className={styles.subtext}>{subtext}</span>}
        </div>
      </div>
    </motion.div>
  );
});

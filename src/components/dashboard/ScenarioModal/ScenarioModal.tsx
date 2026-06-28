import { clsx } from '../../../utils/clsx';
import type { SimulationMode } from '../../../core/models/SimulationProfile';
import styles from './ScenarioModal.module.css';

interface ScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeMode: SimulationMode;
  onSelect: (mode: SimulationMode) => void;
}

const SCENARIOS = [
  { label: 'NORMAL TRAFFIC', value: 'normal' as SimulationMode, icon: '🌊', desc: 'Standard business hours. ~20 updates/sec.' },
  { label: 'BURST TRAFFIC', value: 'burst' as SimulationMode, icon: '⚡', desc: 'High frequency. ~120 updates/sec. 60 FPS.' },
  { label: 'FAILURE STORM', value: 'storm' as SimulationMode, icon: '🌪', desc: '80% failure rate. Cascading alerts test.' },
];

export function ScenarioModal({ isOpen, onClose, activeMode, onSelect }: ScenarioModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>SELECT SIMULATION SCENARIO</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        
        <div className={styles.content}>
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.value}
              className={clsx(styles.card, activeMode === scenario.value && styles.active)}
              onClick={() => {
                onSelect(scenario.value);
                onClose();
              }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{scenario.icon}</span>
                <span className={styles.cardTitle}>{scenario.label}</span>
                {activeMode === scenario.value && <span className={styles.activeTag}>(ACTIVE)</span>}
              </div>
              <p className={styles.desc}>{scenario.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

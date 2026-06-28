import { useState } from 'react';
import { useStreamContext } from '../../../context/stream/StreamContext';
import type { SimulationMode } from '../../../core/models/SimulationProfile';
import { ScenarioModal } from '../ScenarioModal/ScenarioModal';
import styles from './StreamControls.module.css';

export function StreamControls() {
  const { state, start, pause, resume, reset, setProfile } = useStreamContext();
  const { status } = state;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<SimulationMode>('normal');

  const handleModeChange = (mode: SimulationMode) => {
    setActiveMode(mode);
    setProfile(mode);
  };

  return (
    <>
      <div className={styles.controls} id="stream-controls">
        <button
          className={styles.scenarioTriggerBtn}
          onClick={() => setIsModalOpen(true)}
          title="Change simulation scenario"
        >
          <span className={styles.scenarioIcon}>⚡</span>
          Scenario: {activeMode.toUpperCase()}
          <span className={styles.dropdownIcon}>▾</span>
        </button>

        <div className={styles.divider}></div>

        {/* Play/Resume */}
        {(status === 'idle' || status === 'stopped') && (
          <button className={styles.playBtn} onClick={start} title="Start streaming">
            ▶
          </button>
        )}

        {status === 'paused' && (
          <button className={styles.playBtn} onClick={resume} title="Resume streaming">
            ▶
          </button>
        )}

        {/* Pause */}
        {status === 'running' && (
          <button className={styles.pauseBtn} onClick={pause} title="Pause streaming">
            ⏸
          </button>
        )}

        {/* Reset */}
        <button
          className={styles.stopBtn}
          onClick={reset}
          disabled={status === 'idle'}
          title="Reset stream"
        >
          ⏹
        </button>
      </div>

      <ScenarioModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeMode={activeMode}
        onSelect={handleModeChange}
      />
    </>
  );
}

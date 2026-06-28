import { useState, useEffect, useMemo } from 'react';
import { StreamControls } from '../../dashboard/StreamControls/StreamControls';
import { FilterDropdown } from '../../filters/FilterDropdown/FilterDropdown';
import { useDataContext } from '../../../context/data/DataContext';
import { useAllStreamRecords, useStreamContext } from '../../../context/stream/StreamContext';
import { Columns, Download, AlignJustify, Search, X, BarChart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CommandToolbar.module.css';

interface CommandToolbarProps {
  onToggleAnalytics?: () => void;
}

export function CommandToolbar({ onToggleAnalytics }: CommandToolbarProps) {
  const { dataState, toggleFilter, setSearch } = useDataContext();
  const { state: streamState } = useStreamContext();
  const allRecords = useAllStreamRecords();
  const [localSearch, setLocalSearch] = useState(dataState.searchTerm);

  const filterOptions = useMemo(() => {
    const statuses = new Set<string>();
    const departments = new Set<string>();
    const countries = new Set<string>();
    const industries = new Set<string>();
    const automationTypes = new Set<string>();
    const aiEnabled = new Set<string>();
    const cloudDeployment = new Set<string>();

    for (const record of allRecords) {
      if (record.project_status) statuses.add(record.project_status);
      if (record.department) departments.add(record.department);
      if (record.country) countries.add(record.country);
      if (record.industry) industries.add(record.industry);
      if (record.automation_type) automationTypes.add(record.automation_type);
      if (record.ai_enabled !== undefined) aiEnabled.add(record.ai_enabled.toString());
      if (record.cloud_deployment !== undefined) cloudDeployment.add(record.cloud_deployment.toString());
    }

    return {
      status: Array.from(statuses).sort(),
      department: Array.from(departments).sort(),
      country: Array.from(countries).sort(),
      industry: Array.from(industries).sort(),
      automationType: Array.from(automationTypes).sort(),
      aiEnabled: Array.from(aiEnabled).sort(),
      cloudDeployment: Array.from(cloudDeployment).sort(),
    };
  }, [allRecords]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(localSearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, setSearch]);

  return (
    <div className={styles.toolbar}>
      <div className={styles.filtersGroup}>
        <div className={styles.searchWrapper}>
          <Search size={14} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Filter rows..." 
            className={styles.tableSearch} 
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>
        
        <div className={styles.divider} />
        
        <FilterDropdown
          label="Status"
          field="status"
          options={filterOptions.status.map(s => ({ value: s, label: s }))}
          selectedValues={dataState.filters.status}
          onToggle={(value: string) => toggleFilter('status', value)}
        />
        <FilterDropdown
          label="Department"
          field="department"
          options={filterOptions.department.map(d => ({ value: d, label: d }))}
          selectedValues={dataState.filters.department}
          onToggle={(value: string) => toggleFilter('department', value)}
        />
        <FilterDropdown
          label="Country"
          field="country"
          options={filterOptions.country.map(c => ({ value: c, label: c }))}
          selectedValues={dataState.filters.country}
          onToggle={(value: string) => toggleFilter('country', value)}
        />
        <FilterDropdown
          label="Industry"
          field="industry"
          options={filterOptions.industry.map(i => ({ value: i, label: i }))}
          selectedValues={dataState.filters.industry}
          onToggle={(value: string) => toggleFilter('industry', value)}
        />
        <FilterDropdown
          label="Automation Type"
          field="automationType"
          options={filterOptions.automationType.map(a => ({ value: a, label: a }))}
          selectedValues={dataState.filters.automationType}
          onToggle={(value: string) => toggleFilter('automationType', value)}
        />
        <FilterDropdown
          label="AI Enabled"
          field="aiEnabled"
          options={filterOptions.aiEnabled.map(a => ({ value: a, label: a === 'true' ? 'Yes' : 'No' }))}
          selectedValues={dataState.filters.aiEnabled}
          onToggle={(value: string) => toggleFilter('aiEnabled', value)}
        />
        <FilterDropdown
          label="Cloud Deployment"
          field="cloudDeployment"
          options={filterOptions.cloudDeployment.map(c => ({ value: c, label: c === 'true' ? 'Cloud' : 'On-Prem' }))}
          selectedValues={dataState.filters.cloudDeployment}
          onToggle={(value: string) => toggleFilter('cloudDeployment', value)}
        />

        {/* Active Filter Chips */}
        <AnimatePresence>
          {Object.entries(dataState.filters).map(([field, values]) => 
            values.map((val: string) => (
              <motion.div 
                key={`${field}-${val}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={styles.filterChip}
              >
                {field}: {val}
                <button className={styles.chipRemove} onClick={() => toggleFilter(field as any, val)}>
                  <X size={12} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
      
      <div className={styles.controlsGroup}>
        <StreamControls />
        
        <div className={styles.divider} />

        <div className={styles.actionGroup}>
          <motion.button 
            whileHover={streamState.status === 'paused' ? { scale: 1.02, backgroundColor: 'var(--color-accent-primary)', color: 'var(--color-text-inverse)' } : {}} 
            whileTap={streamState.status === 'paused' ? { scale: 0.98 } : {}} 
            className={`${styles.segmentedBtn} ${streamState.status !== 'paused' ? styles.segmentedDisabled : ''}`} 
            title={streamState.status !== 'paused' ? 'Pause stream to view analytics' : 'Open Analytics'}
            disabled={streamState.status !== 'paused'}
            onClick={onToggleAnalytics}
          >
            <span className={styles.segmentedIcon}><BarChart size={16} /></span>
            <span className={styles.segmentedLabel}>Analytics View</span>
          </motion.button>
        </div>

        <div className={styles.divider} />

        <div className={styles.actionGroup}>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={styles.actionBtn} title="Density">
            <AlignJustify size={16} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={styles.actionBtn} title="Columns">
            <Columns size={16} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={styles.actionBtn} title="Export">
            <Download size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

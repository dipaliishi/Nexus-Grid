import { useUiContext } from '../../../context/ui/UiContext';
import { Menu, Bell, ChevronDown, PanelRight } from 'lucide-react';
import { SearchInput } from '../../ui/Inputs/Input';
import { IconButton, Button } from '../../ui/Inputs/Button';
import { StatusChip } from '../../ui/DataDisplay/DataDisplay';
import { Avatar } from '../../ui/DataDisplay/TooltipAvatar';
import { Divider } from '../../ui/Layout/Layout';
import styles from './Header.module.css';

export function Header() {
  const { toggleSidebar, toggleRightPanel } = useUiContext();

  return (
    <header className={styles.header} id="app-header">
      <div className={styles.leftSection}>
        <IconButton 
          icon={<Menu size={18} />} 
          onClick={toggleSidebar} 
          tooltip="Toggle Sidebar"
        />

        <Button 
          variant="ghost" 
          rightIcon={<ChevronDown size={14} />} 
          className={styles.workspaceBtn}
        >
          <div className={styles.logoIcon}>N</div>
          <span>NexusGrid Global</span>
        </Button>
      </div>

      <div className={styles.centerSection}>
        <SearchInput 
          shortcut="⌘K" 
          placeholder="Search commands, bots, or docs..."
          className={styles.search}
        />
      </div>

      <div className={styles.rightSection}>
        <StatusChip status="running" label="Live" pulsing />
        
        <Divider vertical style={{ height: '20px', margin: '0 var(--space-2)' }} />

        <div className={styles.notificationWrapper}>
          <IconButton icon={<Bell size={18} />} tooltip="Notifications" />
          <span className={styles.notificationBadge}></span>
        </div>
        
        <div className={styles.mobileRightToggle}>
          <IconButton icon={<PanelRight size={18} />} tooltip="Intelligence Rail" onClick={toggleRightPanel} />
        </div>

        <Avatar fallback="JS" size="md" />
      </div>
    </header>
  );
}

import { useCallback, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useRealtime } from '../../context/RealtimeContext';
import { useSite } from '../../context/SiteContext';
import { AlertsDrawer } from '../AlertsDrawer/AlertsDrawer';
import { BellIcon, PinIcon } from '../Icons/Icons';
import { LanguageSwitch } from '../LanguageSwitch/LanguageSwitch';
import { ProfileMenu } from '../ProfileMenu/ProfileMenu';
import { Select } from '../Select/Select';
import styles from './Topbar.module.css';

const statusText = { live: 'Live', connecting: 'Connecting…', offline: 'Reconnecting…' };

export function Topbar() {
  const { site, sites, selectSite } = useSite();
  const { alerts, status } = useRealtime();
  const { t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastSeenId, setLastSeenId] = useState('');

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const hasUnread = alerts.length > 0 && alerts[0].id !== lastSeenId;

  function openDrawer() {
    setDrawerOpen(true);
    if (alerts.length > 0) setLastSeenId(alerts[0].id);
  }

  return (
    <header className={styles.topbar}>
      <p className={styles.title}>{t('Crowd Solutions')}</p>
      <span className={styles.divider} />

      <Select
        label="Site"
        value={site.siteId}
        onChange={selectSite}
        options={sites.map((s) => ({ value: s.siteId, label: s.name }))}
        icon={<PinIcon />}
      />

      <div className={styles.right}>
        <span className={`${styles.status} ${styles[status]}`} role="status">
          <i /> {statusText[status]}
        </span>
        <LanguageSwitch />
        <button className={styles.bell} aria-label={t('Alerts')} onClick={openDrawer}>
          <BellIcon width={24} height={24} />
          {hasUnread && <span className={styles.dot} />}
        </button>
        <ProfileMenu />
      </div>

      {drawerOpen && <AlertsDrawer onClose={closeDrawer} />}
    </header>
  );
}

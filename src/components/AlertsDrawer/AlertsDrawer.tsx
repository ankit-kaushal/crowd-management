import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useRealtime } from '../../context/RealtimeContext';
import { useSite } from '../../context/SiteContext';
import { formatTime } from '../../utils/date';
import { CloseIcon, PinIcon } from '../Icons/Icons';
import styles from './AlertsDrawer.module.css';

const severityLabels: Record<string, string> = { high: 'High', medium: 'Medium', low: 'Low' };

export function AlertsDrawer({ onClose }: { onClose: () => void }) {
  const { alerts } = useRealtime();
  const { site } = useSite();
  const { t } = useLanguage();

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  function formatDate(time: number) {
    return new Date(time)
      .toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric', timeZone: site.timezone })
      .replace(',', '');
  }

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label={t('Alerts')} onClick={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <h2>{t('Alerts')}</h2>
          <button autoFocus aria-label="Close alerts" onClick={onClose}>
            <CloseIcon width={24} height={24} />
          </button>
        </header>

        <ul className={styles.list}>
          {alerts.length === 0 && <li className={styles.empty}>{t('No alerts yet')}</li>}

          {alerts.map((alert, index) => {
            const level = severityLabels[alert.severity] ? alert.severity : 'low';
            return (
              <li key={alert.id} className={index === 0 ? `${styles.item} ${styles.newest}` : styles.item}>
                <p className={styles.date}>
                  {formatDate(alert.time)} <b>{formatTime(alert.time, site.timezone)}</b>
                </p>
                <p className={styles.title}>
                  {alert.name} {t(alert.action === 'entry' ? 'Entered' : 'Exited')}
                </p>
                <div className={styles.footer}>
                  <span className={styles.zone}>
                    <PinIcon width={16} height={16} />
                    {alert.zone}
                  </span>
                  <span className={`${styles.badge} ${styles[level]}`}>{t(severityLabels[level])}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}

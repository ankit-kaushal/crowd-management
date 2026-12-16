import type { Visit } from '../../api/types';
import { useLanguage } from '../../context/LanguageContext';
import { formatClock, formatDuration } from '../../utils/date';
import { Skeleton } from '../Skeleton/Skeleton';
import styles from './EntriesTable.module.css';

interface EntriesTableProps {
  rows: Visit[];
  loading: boolean;
  refreshing: boolean;
  timeZone: string;
  pageSize: number;
}

const columns = ['Name', 'Sex', 'Entry', 'Exit', 'Dwell Time'];

function initials(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function EntriesTable({ rows, loading, refreshing, timeZone, pageSize }: EntriesTableProps) {
  const { t } = useLanguage();

  return (
    <div className={styles.wrapper}>
      <table className={refreshing ? `${styles.table} ${styles.refreshing}` : styles.table} aria-busy={loading || refreshing}>
        <thead>
          <tr>
            {columns.map((name) => (
              <th key={name}>{t(name)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: pageSize }, (_, i) => (
                <tr key={i}>
                  <td>
                    <span className={styles.person}>
                      <Skeleton width={32} height={32} circle />
                      <Skeleton width={130} />
                    </span>
                  </td>
                  {columns.slice(1).map((name) => (
                    <td key={name}><Skeleton width={70} /></td>
                  ))}
                </tr>
              ))
            : rows.map((visit) => (
                <tr key={visit.id}>
                  <td>
                    <span className={styles.person}>
                      <span className={styles.avatar}>{initials(visit.name)}</span>
                      {visit.name}
                    </span>
                  </td>
                  <td>{t(visit.gender)}</td>
                  <td><bdi dir="ltr">{formatClock(visit.entryTime, timeZone)}</bdi></td>
                  <td><bdi dir="ltr">{formatClock(visit.exitTime, timeZone)}</bdi></td>
                  <td>{formatDuration(visit.dwellMinutes)}</td>
                </tr>
              ))}
        </tbody>
      </table>
      {!loading && rows.length === 0 && <p className={styles.empty}>{t('No data for this day')}</p>}
    </div>
  );
}

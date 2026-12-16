import { useLanguage } from '../../context/LanguageContext';
import { TrendIcon } from '../Icons/Icons';
import { Skeleton } from '../Skeleton/Skeleton';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string;
  change: number | null;
  loading?: boolean;
  failed?: boolean;
}

export function StatCard({ label, value, change, loading = false, failed = false }: StatCardProps) {
  const { t } = useLanguage();
  const rounded = change === null ? 0 : Math.round(change);

  return (
    <div className={styles.stat} aria-busy={loading}>
      <p className={styles.label}>{label}</p>

      {loading ? (
        <>
          <Skeleton width={120} height={34} />
          <div className={styles.changeSpace}>
            <Skeleton width={150} height={14} />
          </div>
        </>
      ) : (
        <>
          <p className={styles.value}>{failed ? 'Error' : value}</p>
          <div className={styles.changeSpace}>
            {change !== null && (
              <>
                <TrendIcon up={rounded >= 0} />
                <p className={styles.change}>
                  {Math.abs(rounded)}% {t(rounded >= 0 ? 'More than yesterday' : 'Less than yesterday')}
                </p>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

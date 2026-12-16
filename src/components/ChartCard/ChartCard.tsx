import type { ReactNode } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { Skeleton } from '../Skeleton/Skeleton';
import styles from './ChartCard.module.css';

interface ChartCardProps {
  title: string;
  legend?: { name: string; color: string }[];
  loading: boolean;
  error: Error | null;
  onRetry: () => unknown;
  empty: boolean;
  height?: number;
  children: ReactNode;
}

export function ChartCard({ title, legend = [], loading, error, onRetry, empty, height = 280, children }: ChartCardProps) {
  const { t } = useLanguage();

  function body() {
    if (loading) return <Skeleton height={height} />;
    if (error) return <ErrorMessage error={error} onRetry={onRetry} />;
    if (empty) return <p className={styles.empty} style={{ height }}>{t('No data for this day')}</p>;
    return children;
  }

  return (
    <section className={styles.card} aria-busy={loading}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <ul className={styles.legend}>
          {legend.map((item) => (
            <li key={item.name}>
              <i style={{ background: item.color }} />
              {item.name}
            </li>
          ))}
        </ul>
      </div>
      {body()}
    </section>
  );
}

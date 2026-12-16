import { useLanguage } from '../../context/LanguageContext';
import { getPageNumbers } from '../../utils/pagination';
import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({ page, totalPages, onChange, disabled = false }: PaginationProps) {
  const { t } = useLanguage();
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.nav} dir="ltr" aria-label={t('Pagination')}>
      <button className={styles.arrow} aria-label="Previous page" disabled={disabled || page <= 1} onClick={() => onChange(page - 1)}>
        ‹
      </button>

      {getPageNumbers(page, totalPages).map((number, index) =>
        number === null ? (
          <span key={`gap-${index}`} className={styles.gap}>…</span>
        ) : (
          <button
            key={number}
            className={number === page ? `${styles.number} ${styles.current}` : styles.number}
            aria-current={number === page ? 'page' : undefined}
            disabled={disabled}
            onClick={() => onChange(number)}
          >
            {number}
          </button>
        ),
      )}

      <button className={styles.arrow} aria-label="Next page" disabled={disabled || page >= totalPages} onClick={() => onChange(page + 1)}>
        ›
      </button>
    </nav>
  );
}

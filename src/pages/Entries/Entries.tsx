import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';
import { DatePicker } from '../../components/DatePicker/DatePicker';
import { EntriesTable } from '../../components/EntriesTable/EntriesTable';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { Pagination } from '../../components/Pagination/Pagination';
import { useLanguage } from '../../context/LanguageContext';
import { useSite } from '../../context/SiteContext';
import { dayRange, todayKey } from '../../utils/date';
import styles from './Entries.module.css';

const PAGE_SIZE = 10;

export default function Entries() {
  const { site } = useSite();
  const { t } = useLanguage();
  const timeZone = site.timezone;
  const today = todayKey(timeZone);

  const [pickedDay, setPickedDay] = useState('');
  const day = pickedDay || today;

  const [pageState, setPageState] = useState({ siteId: site.siteId, page: 1 });
  const page = pageState.siteId === site.siteId ? pageState.page : 1;
  const setPage = (newPage: number) => setPageState({ siteId: site.siteId, page: newPage });

  const query = useQuery({
    queryKey: ['entries', site.siteId, day, page],
    queryFn: ({ signal }) => api.entries(site.siteId, dayRange(day, timeZone), page, PAGE_SIZE, signal),
    placeholderData: keepPreviousData,
  });

  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / PAGE_SIZE));

  function changeDay(newDay: string) {
    setPickedDay(newDay);
    setPage(1);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>{t('Overview')}</h1>
        <DatePicker value={day} today={today} onChange={changeDay} />
      </header>

      {query.isError ? (
        <ErrorMessage error={query.error} onRetry={query.refetch} />
      ) : (
        <EntriesTable
          rows={query.data?.rows ?? []}
          loading={query.isPending}
          refreshing={query.isPlaceholderData}
          timeZone={timeZone}
          pageSize={PAGE_SIZE}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} disabled={query.isPlaceholderData} />
    </div>
  );
}

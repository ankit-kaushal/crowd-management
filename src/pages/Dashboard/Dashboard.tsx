import { useState } from 'react';
import { api } from '../../api/client';
import { ChartCard } from '../../components/ChartCard/ChartCard';
import { DatePicker } from '../../components/DatePicker/DatePicker';
import { DemographicsChart } from '../../components/charts/DemographicsChart';
import { DemographicsPie } from '../../components/charts/DemographicsPie';
import { OccupancyChart } from '../../components/charts/OccupancyChart';
import { StatCard } from '../../components/StatCard/StatCard';
import { useLanguage } from '../../context/LanguageContext';
import { useRealtime } from '../../context/RealtimeContext';
import { useSite } from '../../context/SiteContext';
import { useMetric } from '../../hooks/useMetric';
import { dayRange, formatDwell, previousDay, todayKey } from '../../utils/date';
import styles from './Dashboard.module.css';

function percentChange(now?: number | null, before?: number | null) {
  if (now === null || now === undefined || !before) return null;
  return ((now - before) / before) * 100;
}

export default function Dashboard() {
  const { site } = useSite();
  const { t } = useLanguage();
  const { occupancy: liveCount } = useRealtime();

  const timeZone = site.timezone;
  const today = todayKey(timeZone);
  const [pickedDay, setPickedDay] = useState('');
  const day = pickedDay || today;
  const isToday = day === today;

  const range = dayRange(day, timeZone);
  const yesterday = previousDay(range);

  const footfall = useMetric('footfall', range, api.footfall, isToday);
  const footfallBefore = useMetric('footfall-before', yesterday, api.footfall, false);
  const dwell = useMetric('dwell', range, api.dwell, isToday);
  const dwellBefore = useMetric('dwell-before', yesterday, api.dwell, false);
  const occupancy = useMetric('occupancy', range, api.occupancy, isToday);
  const occupancyBefore = useMetric('occupancy-before', yesterday, api.occupancy, false);
  const demographics = useMetric('demographics', range, api.demographics, isToday);

  const points = occupancy.data ?? [];
  const lastPoint = points[points.length - 1];
  const yesterdayLast = occupancyBefore.data?.[occupancyBefore.data.length - 1];

  const currentOccupancy = isToday ? (liveCount ?? lastPoint?.value ?? null) : (lastPoint?.value ?? null);
  const occupancyLoading = isToday ? liveCount === null && occupancy.isPending : occupancy.isPending;

  const male = demographics.data?.male ?? 0;
  const female = demographics.data?.female ?? 0;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>{t('Overview')}</h1>
        <DatePicker value={day} today={today} onChange={setPickedDay} />
      </header>

      <h2 className={styles.section}>{t('Occupancy')}</h2>
      <div className={styles.statRow}>
        <div className={`${styles.card} ${styles.twoStats}`}>
          <StatCard
            label={t('Live Occupancy')}
            value={currentOccupancy === null ? '--' : currentOccupancy.toLocaleString()}
            change={percentChange(currentOccupancy, yesterdayLast?.value)}
            loading={occupancyLoading}
            failed={isToday ? liveCount === null && occupancy.isError : occupancy.isError}
          />
          <StatCard
            label={t(isToday ? "Today's Footfall" : 'Footfall')}
            value={footfall.data === undefined ? '--' : footfall.data.toLocaleString()}
            change={percentChange(footfall.data, footfallBefore.data)}
            loading={footfall.isPending}
            failed={footfall.isError}
          />
        </div>
        <div className={styles.card}>
          <StatCard
            label={t('Avg Dwell Time')}
            value={dwell.data === undefined ? '--' : formatDwell(dwell.data)}
            change={percentChange(dwell.data, dwellBefore.data)}
            loading={dwell.isPending}
            failed={dwell.isError}
          />
        </div>
      </div>

      <ChartCard
        title={t('Overall Occupancy')}
        legend={[{ name: t('Occupancy'), color: '#40908e' }]}
        loading={occupancy.isPending}
        error={occupancy.error}
        onRetry={occupancy.refetch}
        empty={points.length === 0}
      >
        <OccupancyChart points={points} timeZone={timeZone} rangeStart={range.from} isToday={isToday} />
      </ChartCard>

      <h2 className={styles.section}>{t('Demographics')}</h2>
      <div className={styles.demographicsRow}>
        <ChartCard
          title={t('Chart of Demographics')}
          loading={demographics.isPending}
          error={demographics.error}
          onRetry={demographics.refetch}
          empty={male + female === 0}
          height={300}
        >
          <DemographicsPie male={male} female={female} />
        </ChartCard>

        <ChartCard
          title={t('Demographics Analysis')}
          legend={[{ name: t('Male'), color: '#8ab1b0' }, { name: t('Female'), color: '#bedfe0' }]}
          loading={demographics.isPending}
          error={demographics.error}
          onRetry={demographics.refetch}
          empty={!demographics.data?.timeline.length}
          height={300}
        >
          <DemographicsChart timeline={demographics.data?.timeline ?? []} timeZone={timeZone} rangeStart={range.from} isToday={isToday} />
        </ChartCard>
      </div>
    </div>
  );
}

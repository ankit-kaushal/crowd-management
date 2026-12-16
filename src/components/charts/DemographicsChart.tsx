import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { GenderPoint } from '../../api/types';
import { useLanguage } from '../../context/LanguageContext';
import { formatTime } from '../../utils/date';
import { countAxis, grid, timeAxis } from './axes';

interface DemographicsChartProps {
  timeline: GenderPoint[];
  timeZone: string;
  rangeStart: number;
  isToday: boolean;
}

export function DemographicsChart({ timeline, timeZone, rangeStart, isToday }: DemographicsChartProps) {
  const { t } = useLanguage();
  const format = (time: number) => formatTime(time, timeZone);

  return (
    <div dir="ltr" style={{ height: 280 }}>
      <ResponsiveContainer>
        <AreaChart data={timeline}>
          {grid()}
          {timeAxis(format, t('Time'), rangeStart, isToday)}
          {countAxis(t('Count'))}
          <Tooltip labelFormatter={(time) => format(Number(time))} />
          <Area dataKey="male" name={t('Male')} stroke="#6f9f9e" strokeWidth={2} fill="#8ab1b0" fillOpacity={0.12} />
          <Area dataKey="female" name={t('Female')} stroke="#a5d3d4" strokeWidth={2} fill="#bedfe0" fillOpacity={0.15} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

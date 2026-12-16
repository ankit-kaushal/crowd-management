import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip } from 'recharts';
import type { Point } from '../../api/types';
import { useLanguage } from '../../context/LanguageContext';
import { formatTime } from '../../utils/date';
import { countAxis, grid, timeAxis } from './axes';

interface OccupancyChartProps {
  points: Point[];
  timeZone: string;
  rangeStart: number;
  isToday: boolean;
}

export function OccupancyChart({ points, timeZone, rangeStart, isToday }: OccupancyChartProps) {
  const { t } = useLanguage();
  const format = (time: number) => formatTime(time, timeZone);
  const newest = points[points.length - 1];

  return (
    <div dir="ltr" style={{ height: 280 }}>
      <ResponsiveContainer>
        <AreaChart data={points} margin={{ top: 24 }}>
          <defs>
            <linearGradient id="occupancyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#40908e" stopOpacity={0.2} />
              <stop offset="1" stopColor="#40908e" stopOpacity={0} />
            </linearGradient>
          </defs>
          {grid()}
          {timeAxis(format, t('Time'), rangeStart, isToday)}
          {countAxis(t('Count'))}
          <Tooltip labelFormatter={(time) => format(Number(time))} />
          <Area dataKey="value" name={t('Occupancy')} stroke="#6fa5a4" strokeWidth={2} fill="url(#occupancyFill)" />
          {isToday && newest && (
            <ReferenceLine
              x={newest.time}
              stroke="#a83026"
              strokeDasharray="4 4"
              strokeWidth={2}
              label={{ value: `● ${t('LIVE')}`, position: 'top', fill: '#a83026', fontSize: 11, fontWeight: 600 }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

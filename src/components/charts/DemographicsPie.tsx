import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useLanguage } from '../../context/LanguageContext';
import { PersonIcon } from '../Icons/Icons';
import styles from './DemographicsPie.module.css';

export function DemographicsPie({ male, female }: { male: number; female: number }) {
  const { t } = useLanguage();
  const total = male + female;
  const malePercent = total === 0 ? 0 : Math.round((male / total) * 100);

  return (
    <div>
      <div className={styles.chart} dir="ltr">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={[{ name: t('Male'), value: male }, { name: t('Female'), value: female }]}
              dataKey="value"
              innerRadius="72%"
              outerRadius="96%"
              paddingAngle={4}
              cornerRadius={8}
              startAngle={100}
              endAngle={460}
              isAnimationActive={false}
            >
              <Cell fill="#8ab1b0" />
              <Cell fill="#bedfe0" />
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <p className={styles.centre}>
          {t('Total Crowd')}
          <b>100%</b>
        </p>
      </div>

      <ul className={styles.list}>
        <li><PersonIcon style={{ color: '#8ab1b0' }} /><b>{malePercent}%</b> {t('Males')}</li>
        <li><PersonIcon style={{ color: '#bedfe0' }} /><b>{100 - malePercent}%</b> {t('Females')}</li>
      </ul>
    </div>
  );
}

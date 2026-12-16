import { useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CalendarIcon } from '../Icons/Icons';
import styles from './DatePicker.module.css';

interface DatePickerProps {
  value: string;
  today: string;
  onChange: (value: string) => void;
}

export function DatePicker({ value, today, onChange }: DatePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, language } = useLanguage();

  let label = t('Today');
  if (value !== today) {
    label = new Date(`${value}T12:00:00`).toLocaleDateString(language === 'ar' ? 'ar' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  return (
    <div className={styles.wrapper}>
      <button type="button" className={styles.button} onClick={() => inputRef.current?.showPicker()}>
        <CalendarIcon />
        {label}
      </button>
      <input
        ref={inputRef}
        type="date"
        className={styles.input}
        aria-label="Pick a date"
        tabIndex={-1}
        value={value}
        max={today}
        onChange={(e) => e.target.value && onChange(e.target.value)}
      />
    </div>
  );
}

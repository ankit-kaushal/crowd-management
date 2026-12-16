import { useLanguage } from '../../context/LanguageContext';
import styles from './LanguageSwitch.module.css';

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={styles.switch} role="group" aria-label="Language">
      <button className={language === 'en' ? styles.active : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
        En
      </button>
      <button className={language === 'ar' ? styles.active : ''} aria-pressed={language === 'ar'} onClick={() => setLanguage('ar')}>
        ع
      </button>
    </div>
  );
}

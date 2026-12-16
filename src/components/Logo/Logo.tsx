import { useState } from 'react';
import styles from './Logo.module.css';

export function Logo() {
  const [missing, setMissing] = useState(false);

  if (missing) return <span className={styles.text}>Crowd Solutions</span>;
  return <img src="/logo.svg" alt="Company logo" className={styles.image} onError={() => setMissing(true)} />;
}

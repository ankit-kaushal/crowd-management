import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { EntriesIcon, HomeIcon, MenuIcon, NetworkLines, PowerIcon } from '../Icons/Icons';
import { Logo } from '../Logo/Logo';
import styles from './Sidebar.module.css';

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export function Sidebar() {
  const { logout } = useAuth();
  const { t } = useLanguage();
  const [open, setOpen] = useState(window.innerWidth >= 768);

  const labelClass = open ? '' : 'sr-only';

  return (
    <aside className={open ? styles.sidebar : `${styles.sidebar} ${styles.collapsed}`}>
      <NetworkLines />

      <div className={styles.head}>
        {open && <Logo />}
        <button className={styles.toggle} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <MenuIcon />
        </button>
      </div>

      <nav className={styles.nav}>
        <NavLink to="/" end className={linkClass}>
          <HomeIcon />
          <span className={labelClass}>{t('Overview')}</span>
        </NavLink>
        <NavLink to="/entries" className={linkClass}>
          <EntriesIcon />
          <span className={labelClass}>{t('Crowd Entries')}</span>
        </NavLink>
      </nav>

      <button className={`${styles.link} ${styles.logout}`} onClick={logout}>
        <PowerIcon />
        <span className={labelClass}>{t('Logout')}</span>
      </button>
    </aside>
  );
}

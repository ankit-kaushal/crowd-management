import type { SVGProps } from 'react';
import styles from './Icons.module.css';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...rest }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {children}
    </svg>
  );
}

export const HomeIcon = (p: IconProps) => <Icon {...p}><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" /></Icon>;
export const EntriesIcon = (p: IconProps) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="m8 8 8 8M8 13V8h5M16 11v5h-5" /></Icon>;
export const PowerIcon = (p: IconProps) => <Icon {...p}><path d="M12 3v8M6.3 7a8 8 0 1 0 11.4 0" /></Icon>;
export const MenuIcon = (p: IconProps) => <Icon {...p}><path d="M5 7h14M5 12h14M5 17h14" /></Icon>;
export const PinIcon = (p: IconProps) => <Icon {...p}><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>;
export const BellIcon = (p: IconProps) => <Icon {...p}><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8zM10 20a2 2 0 0 0 4 0" /></Icon>;
export const CalendarIcon = (p: IconProps) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon>;
export const EyeIcon = (p: IconProps) => <Icon {...p}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const CloseIcon = (p: IconProps) => <Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>;

export function PersonIcon(p: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...p}>
      <circle cx="12" cy="4" r="3" />
      <path d="M8 8h8l1 8h-2l-1 8h-4l-1-8H7z" />
    </Icon>
  );
}

export function TrendIcon({ up }: { up: boolean }) {
  const path = up ? 'M2 16c3-7 6-7 9-3s6 2 10-6M15 7h6v5' : 'M2 9c3 7 6 7 9 3s6-2 10 6M15 18h6v-5';
  return <Icon className={up ? styles.up : styles.down}><path d={path} /></Icon>;
}

export function NetworkLines() {
  return (
    <svg className={styles.network} viewBox="0 0 220 600" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <path d="M0 405 75 425 185 395 230 390M0 535 165 570 230 530M75 425 165 570 190 270 75 425 0 530M75 425 95 140M75 425 0 300M165 570 60 650M165 570 230 650M185 395 230 440M190 270 120 170M75 425 45 650" />
    </svg>
  );
}

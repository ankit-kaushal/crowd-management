import type { Range } from '../api/types';

const DAY = 86_400_000;

export const todayKey = (timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());

function offset(t: number, timeZone: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric',
    }).formatToParts(t).map((x) => [x.type, Number(x.value)]),
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000;
}

export function dayRange(key: string, timeZone: string): Range {
  const utc = Date.parse(`${key}T00:00:00Z`);
  const from = utc - offset(utc - offset(utc, timeZone), timeZone);
  const now = Math.floor(Date.now() / 60_000) * 60_000;
  return { from, to: Math.min(from + DAY - 1, now) };
}
export const previousDay = ({ from, to }: Range): Range => ({ from: from - DAY, to: to - DAY });

const two = (n: number) => String(n).padStart(2, '0');

export const formatTime = (t: number | null, timeZone?: string) =>
  t == null ? '--' : new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone });
export const formatClock = (t: number | null, timeZone?: string) =>
  t == null ? '--' : new Date(t).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone });
export const formatDuration = (minutes: number | null) =>
  minutes == null ? '--' : `${two(Math.floor(Math.round(minutes) / 60))}:${two(Math.round(minutes) % 60)}`;
export const formatDwell = (minutes: number | null) => {
  if (minutes == null) return '--';
  const s = Math.round(minutes * 60);
  return `${two(Math.floor(s / 60))}min ${two(s % 60)}sec`;
};

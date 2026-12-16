import type { Demographics, Page, Point, Range, Visit } from './types';

export const sites = [
  { siteId: 'DEMO-1', name: 'Demo Mall', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
];
export const demoUser = { email: 'demo@crowd.io', password: 'demo1234' };
const STEP = 15 * 60_000;

const hours = ({ from, to }: Range) => {
  const out: number[] = [];
  for (let t = from; t <= to; t += STEP) out.push(t);
  return out;
};
const curve = (t: number) => {
  const d = new Date(t);
  const h = d.getHours() + d.getMinutes() / 60;
  const peak = Math.max(0, Math.sin(((h - 7) / 15) * Math.PI));
  return Math.round(peak * 220 + 14 + 8 * Math.sin(h * 2 + d.getDate()));
};

export const currentOccupancy = () => curve(Date.now());
export const occupancy = (r: Range): Point[] => hours(r).map((time) => ({ time, value: curve(time) }));

export function demographics(r: Range): Demographics {
  const timeline = hours(r).map((time) => {
    const male = Math.round(curve(time) * 0.56);
    return { time, male, female: curve(time) - male };
  });
  return {
    timeline,
    male: timeline.reduce((s, p) => s + p.male, 0),
    female: timeline.reduce((s, p) => s + p.female, 0),
  };
}

export const footfall = (r: Range) => Math.round(occupancy(r).reduce((s, p) => s + p.value, 0) * 0.2);
export const dwell = (r: Range) => 32 + (new Date(r.from).getDate() % 9);

const names = ['Aarav Sharma', 'Diya Patel', 'Kabir Singh', 'Ananya Rao', 'Vihaan Gupta', 'Isha Nair', 'Rohan Das', 'Meera Iyer'];

export function entries(r: Range, page: number, pageSize: number): Page {
  const total = 137;
  const span = r.to - r.from;
  const rows: Visit[] = [];
  for (let i = (page - 1) * pageSize; i < Math.min(page * pageSize, total); i++) {
    const entryTime = r.to - Math.round((span * (i + 1)) / (total + 1));
    const minutes = 8 + ((i * 37) % 95);
    const exitTime = entryTime + minutes * 60_000;
    const inside = exitTime > r.to;
    rows.push({
      id: `v${i}`,
      name: names[i % names.length],
      zone: ['Main Gate', 'Food Court', 'Lobby'][i % 3],
      gender: i % 2 ? 'Female' : 'Male',
      entryTime,
      exitTime: inside ? null : exitTime,
      dwellMinutes: inside ? null : minutes,
    });
  }
  return { rows, total };
}

export interface Point { time: number; value: number }
export interface GenderPoint { time: number; male: number; female: number }
export interface Demographics { male: number; female: number; timeline: GenderPoint[] }
export interface Visit {
  id: string;
  name: string;
  gender: string;
  zone: string;
  entryTime: number | null;
  exitTime: number | null;
  dwellMinutes: number | null;
}
export interface Page { rows: Visit[]; total: number }
export interface Range { from: number; to: number }
export interface Alert {
  id: string;
  name: string;
  action: 'entry' | 'exit';
  zone: string;
  site: string;
  severity: string;
  time: number;
}
export interface Site { siteId: string; name: string; timezone: string; city?: string }

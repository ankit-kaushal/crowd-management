import type { Alert, Demographics, Page, Point, Range, Site } from './types';

export const paths = {
  login: '/api/auth/login',
  sites: '/api/sites',
  simStart: '/api/sim/start',
  simStop: '/api/sim/stop',
  footfall: '/api/analytics/footfall',
  dwell: '/api/analytics/dwell',
  occupancy: '/api/analytics/occupancy',
  demographics: '/api/analytics/demographics',
  entries: '/api/analytics/entry-exit',
};

export const socketEvents = {
  alert: 'alert',
  liveOccupancy: 'live_occupancy',
};

export function loginBody(email: string, password: string) {
  return { email, password };
}

export function rangeBody(siteId: string, range: Range) {
  return { siteId, fromUtc: range.from, toUtc: range.to };
}

export function entriesBody(siteId: string, range: Range, page: number, pageSize: number) {
  return { ...rangeBody(siteId, range), pageNumber: page, pageSize };
}

type Raw = any;

function toTime(value: Raw): number | null {
  if (value === null || value === undefined || value === '') return null;
  return typeof value === 'number' ? value : Date.parse(value);
}

function required(raw: Raw, key: string): Raw {
  if (raw === null || raw === undefined || raw[key] === undefined) {
    throw new Error(`Unexpected API response: "${key}" is missing (see src/api/contract.ts)`);
  }
  return raw[key];
}

function listFrom(raw: Raw): Raw[] {
  if (Array.isArray(raw)) return raw;
  const list = raw?.buckets ?? raw?.data ?? raw?.timeline ?? raw?.records;
  if (!Array.isArray(list)) throw new Error('Unexpected API response: expected a list of buckets');
  return list;
}

export function parseToken(raw: Raw): string {
  if (typeof raw === 'string') return raw;
  return raw?.token ?? raw?.accessToken ?? raw?.jwt ?? raw?.data?.token ?? raw?.data?.accessToken ?? required(raw, 'token');
}

export function parseSites(raw: Raw): Site[] {
  return raw;
}

export function parseFootfall(raw: Raw): number {
  return Number(required(raw, 'footfall'));
}

export function parseDwell(raw: Raw): number | null {
  if (raw?.dwellRecords === 0) return null;
  return Number(required(raw, 'avgDwellMinutes'));
}

export function parseOccupancy(raw: Raw): Point[] {
  return listFrom(raw)
    .map((b) => ({
      time: toTime(b.utc ?? b.timestamp ?? b.time ?? b.hourUtc ?? b.fromUtc ?? b.startUtc) as number,
      value: Number(b.avg ?? b.avgOccupancy ?? b.occupancy ?? b.count ?? b.value ?? 0),
    }))
    .filter((p) => Number.isFinite(p.time));
}

export function parseDemographics(raw: Raw): Demographics {
  const timeline = listFrom(raw)
    .map((b) => ({
      time: toTime(b.utc ?? b.timestamp ?? b.time ?? b.hourUtc ?? b.fromUtc ?? b.startUtc) as number,
      male: Number(b.male ?? b.maleCount ?? 0),
      female: Number(b.female ?? b.femaleCount ?? 0),
    }))
    .filter((p) => Number.isFinite(p.time));
  let male = 0;
  let female = 0;
  timeline.forEach((p) => {
    male += p.male;
    female += p.female;
  });
  return { timeline, male, female };
}

export function parseEntries(raw: Raw): Page {
  const records: Raw[] = required(raw, 'records');
  return {
    total: Number(required(raw, 'totalRecords')),
    rows: records.map((r, index) => ({
      id: `${r.personId}-${r.entryUtc}-${index}`,
      name: r.personName ?? 'Unknown',
      gender: r.gender ?? r.sex ?? '--',
      zone: r.zoneName ?? '--',
      entryTime: toTime(r.entryUtc),
      exitTime: toTime(r.exitUtc || null),
      dwellMinutes: r.exitUtc ? (r.dwellMinutes ?? null) : null,
    })),
  };
}

export function parseAlert(raw: Raw): Alert {
  const rawAction = String(
    raw?.actionType ?? raw?.action_type ?? raw?.action ?? raw?.eventType ?? raw?.direction ?? raw?.event ?? raw?.type ?? '',
  )
    .trim()
    .toLowerCase();
  const isExit = ['exit', 'exited', 'out', 'leave', 'checkout', 'check_out', 'departure'].includes(rawAction) || Boolean(raw?.exitUtc);
  return {
    id: String(raw?.eventId ?? raw?.id ?? `${Date.now()}-${Math.random()}`),
    name: raw?.personName ?? raw?.name ?? 'Visitor',
    action: isExit ? 'exit' : 'entry',
    zone: raw?.zoneName ?? raw?.zone ?? 'Unknown zone',
    site: raw?.siteName ?? raw?.site ?? '',
    severity: String(raw?.severity ?? 'low').toLowerCase(),
    time: toTime(raw?.ts ?? raw?.timestamp ?? raw?.utc ?? raw?.time ?? raw?.exitUtc ?? raw?.entryUtc) ?? Date.now(),
  };
}

export function parseLiveOccupancy(raw: Raw): number {
  const value = typeof raw === 'number' ? raw : (raw?.siteOccupancy ?? raw?.occupancy ?? raw?.count);
  if (value === undefined || value === null || !Number.isFinite(Number(value))) {
    throw new Error('Live occupancy event has no count');
  }
  return Number(value);
}

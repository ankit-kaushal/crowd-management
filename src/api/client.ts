import * as contract from './contract';
import * as mock from './mock';
import type { Range } from './types';

export const useMock = import.meta.env.VITE_USE_MOCK === 'true';

const TOKEN_KEY = 'cms.token';

export const tokenStore = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token: string) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request(method: 'GET' | 'POST', path: string, body?: unknown, signal?: AbortSignal) {
  const headers: Record<string, string> = {};
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(path, {
    method,
    headers,
    signal,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && path !== contract.paths.login) {
      window.dispatchEvent(new Event('cms:logout'));
    }
    throw new ApiError(data?.errorMessage ?? data?.message ?? `Request failed (${response.status})`, response.status);
  }
  return data;
}

const post = (path: string, body: unknown, signal?: AbortSignal) => request('POST', path, body, signal);

async function fake<T>(value: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return value;
}

export const api = {
  async login(email: string, password: string): Promise<string> {
    if (useMock) {
      if (email !== mock.demoUser.email || password !== mock.demoUser.password) {
        throw new ApiError('Invalid email or password', 401);
      }
      return fake('demo-token');
    }
    return contract.parseToken(await post(contract.paths.login, contract.loginBody(email, password)));
  },

  async sites(signal?: AbortSignal) {
    if (useMock) return fake(mock.sites);
    return contract.parseSites(await request('GET', contract.paths.sites, undefined, signal));
  },

  simulation(action: 'start' | 'stop') {
    return request('GET', action === 'start' ? contract.paths.simStart : contract.paths.simStop);
  },

  async footfall(siteId: string, range: Range, signal?: AbortSignal) {
    if (useMock) return fake(mock.footfall(range));
    return contract.parseFootfall(await post(contract.paths.footfall, contract.rangeBody(siteId, range), signal));
  },

  async dwell(siteId: string, range: Range, signal?: AbortSignal) {
    if (useMock) return fake(mock.dwell(range));
    return contract.parseDwell(await post(contract.paths.dwell, contract.rangeBody(siteId, range), signal));
  },

  async occupancy(siteId: string, range: Range, signal?: AbortSignal) {
    if (useMock) return fake(mock.occupancy(range));
    return contract.parseOccupancy(await post(contract.paths.occupancy, contract.rangeBody(siteId, range), signal));
  },

  async demographics(siteId: string, range: Range, signal?: AbortSignal) {
    if (useMock) return fake(mock.demographics(range));
    return contract.parseDemographics(await post(contract.paths.demographics, contract.rangeBody(siteId, range), signal));
  },

  async entries(siteId: string, range: Range, page: number, pageSize: number, signal?: AbortSignal) {
    if (useMock) return fake(mock.entries(range, page, pageSize));
    return contract.parseEntries(await post(contract.paths.entries, contract.entriesBody(siteId, range, page, pageSize), signal));
  },
};

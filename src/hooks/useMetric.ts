import { useQuery } from '@tanstack/react-query';
import type { Range } from '../api/types';
import { useSite } from '../context/SiteContext';
import { dayRange, todayKey } from '../utils/date';

type Fetcher<T> = (siteId: string, range: Range, signal?: AbortSignal) => Promise<T>;

export function useMetric<T>(name: string, range: Range, fetcher: Fetcher<T>, isToday: boolean) {
  const { site } = useSite();

  return useQuery({
    queryKey: [name, site.siteId, range.from],
    queryFn: ({ signal }) => {
      const finalRange = isToday ? dayRange(todayKey(site.timezone), site.timezone) : range;
      return fetcher(site.siteId, finalRange, signal);
    },
    staleTime: 60_000,
    refetchInterval: isToday ? 60_000 : false,
  });
}

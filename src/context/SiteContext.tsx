import { createContext, useContext, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import type { Site } from '../api/types';
import { ErrorMessage } from '../components/ErrorMessage/ErrorMessage';
import { PageLoader } from '../components/Spinner/Spinner';

interface SiteValue {
  site: Site;
  sites: Site[];
  selectSite: (siteId: string) => void;
}

const SiteContext = createContext<SiteValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState('');
  const query = useQuery({
    queryKey: ['sites'],
    queryFn: ({ signal }) => api.sites(signal),
    staleTime: Infinity,
  });

  if (query.isPending) return <PageLoader />;
  if (query.isError) return <ErrorMessage error={query.error} onRetry={query.refetch} />;

  const sites = query.data;
  const site = sites.find((s) => s.siteId === selectedId) ?? sites[0];
  if (!site) return <p style={{ padding: 32 }}>No sites are available for this account.</p>;

  return <SiteContext.Provider value={{ site, sites, selectSite: setSelectedId }}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error('useSite must be used inside SiteProvider');
  return value;
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { io } from 'socket.io-client';
import { tokenStore, useMock } from '../api/client';
import { parseAlert, parseLiveOccupancy, socketEvents } from '../api/contract';
import { currentOccupancy } from '../api/mock';
import type { Alert } from '../api/types';

export type ConnectionStatus = 'connecting' | 'live' | 'offline';

interface RealtimeValue {
  status: ConnectionStatus;
  occupancy: number | null;
  alerts: Alert[];
}

const RealtimeContext = createContext<RealtimeValue>({ status: 'connecting', occupancy: null, alerts: [] });

const MAX_ALERTS = 50;

export function RealtimeProvider({ siteId, children }: { siteId: string; children: ReactNode }) {
  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const [occupancy, setOccupancy] = useState<number | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    function addAlert(alert: Alert) {
      setAlerts((old) => {
        if (old.some((a) => a.id === alert.id)) return old;
        return [alert, ...old].slice(0, MAX_ALERTS);
      });
    }

    if (useMock) {
      let count = currentOccupancy();
      setStatus('live');
      setOccupancy(count);
      const names = ['Ahmad', 'Mathew', 'Rony', 'Meera'];
      const zones = ['Main Gate', 'Food Court', 'Lobby'];
      const levels = ['low', 'medium', 'high'];

      const timer = setInterval(() => {
        const action = Math.random() > 0.45 ? 'entry' : 'exit';
        count = Math.max(0, count + (action === 'entry' ? 1 : -1));
        setOccupancy(count);
        addAlert({
          id: crypto.randomUUID(),
          name: names[Math.floor(Math.random() * names.length)],
          action,
          zone: zones[count % zones.length],
          site: 'Demo Mall',
          severity: levels[Math.floor(Math.random() * levels.length)],
          time: Date.now(),
        });
      }, 4000);
      return () => clearInterval(timer);
    }

    const socketOrigin = import.meta.env.PROD ? import.meta.env.VITE_API_ORIGIN : undefined;
    const socket = socketOrigin
      ? io(socketOrigin, { auth: { token: tokenStore.get() } })
      : io({ auth: { token: tokenStore.get() } });

    function isOtherSite(data: { siteId?: string }) {
      return data?.siteId !== undefined && data.siteId !== siteId;
    }

    socket.on('connect', () => setStatus('live'));
    socket.on('disconnect', () => setStatus('offline'));
    socket.on('connect_error', () => setStatus('offline'));

    socket.on(socketEvents.alert, (data) => {
      if (isOtherSite(data)) return;
      try {
        addAlert(parseAlert(data));
      } catch {}
    });

    socket.on(socketEvents.liveOccupancy, (data) => {
      if (isOtherSite(data)) return;
      try {
        setOccupancy(parseLiveOccupancy(data));
      } catch {}
    });

    if (import.meta.env.DEV) {
      socket.onAny((eventName) => console.debug('[socket] event:', eventName));
    }

    return () => {
      socket.off();
      socket.disconnect();
    };
  }, [siteId]);

  return <RealtimeContext.Provider value={{ status, occupancy, alerts }}>{children}</RealtimeContext.Provider>;
}

export function useRealtime() {
  return useContext(RealtimeContext);
}

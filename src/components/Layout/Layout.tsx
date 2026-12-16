import { Suspense, type ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { RealtimeProvider } from '../../context/RealtimeContext';
import { SiteProvider, useSite } from '../../context/SiteContext';
import { PageLoader } from '../Spinner/Spinner';
import { Sidebar } from '../Sidebar/Sidebar';
import { Topbar } from '../Topbar/Topbar';
import styles from './Layout.module.css';

function WithRealtime({ children }: { children: ReactNode }) {
  const { site } = useSite();
  return <RealtimeProvider key={site.siteId} siteId={site.siteId}>{children}</RealtimeProvider>;
}

export function Layout() {
  return (
    <SiteProvider>
      <WithRealtime>
        <div className={styles.shell}>
          <Sidebar />
          <div className={styles.content}>
            <Topbar />
            <main className={styles.main}>
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </main>
          </div>
        </div>
      </WithRealtime>
    </SiteProvider>
  );
}

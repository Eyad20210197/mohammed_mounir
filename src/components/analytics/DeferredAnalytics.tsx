import React, { Suspense, lazy, useEffect, useState } from 'react';

const LazyVercelAnalytics = lazy(() =>
  import('@vercel/analytics/react')
    .then((mod) => ({ default: mod.Analytics }))
    .catch(() => ({ default: () => null }))
);

/**
 * Loads Vercel Web Analytics only after the page has finished its initial load
 * and the main thread is idle, keeping it completely out of the critical
 * rendering path (zero impact on initial bundle, FCP, LCP, or TBT).
 */
export const DeferredAnalytics: React.FC = () => {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const triggerLoad = () => setShouldLoad(true);

    const scheduleWhenIdle = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(triggerLoad, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(triggerLoad, 1000);
      }
    };

    if (document.readyState === 'complete') {
      scheduleWhenIdle();
    } else {
      window.addEventListener('load', scheduleWhenIdle, { once: true });
    }

    return () => {
      window.removeEventListener('load', scheduleWhenIdle);
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!shouldLoad) return null;

  return (
    <Suspense fallback={null}>
      <LazyVercelAnalytics mode={import.meta.env.PROD ? 'production' : 'development'} />
    </Suspense>
  );
};

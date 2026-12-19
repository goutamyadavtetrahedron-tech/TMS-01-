// app/providers/ReduxProvider.tsx
'use client';

import { ReactNode, Suspense, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/lib/store/store';
import SiteTracker from '@/components/analytics/SiteTracker';

interface ReduxProviderProps {
  children: ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  useEffect(() => {
    try {
      localStorage.removeItem('persist:root');
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  return (
    <Provider store={store}>
      <Suspense fallback={null}>
        <SiteTracker />
      </Suspense>
      {children}
    </Provider>
  );
}

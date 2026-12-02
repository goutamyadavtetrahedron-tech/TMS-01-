// app/providers/ReduxProvider.tsx
'use client';

import { ReactNode, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/lib/store/store';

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

  return <Provider store={store}>{children}</Provider>;
}

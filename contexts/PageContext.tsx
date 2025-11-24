'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface PageContextType {
  totalLaunches: number;
  loading: boolean;
  setTotalLaunches: (count: number) => void;
  setLoading: (loading: boolean) => void;
}

const PageContext = createContext<PageContextType | undefined>(undefined);

export function PageProvider({ children }: { children: ReactNode }) {
  const [totalLaunches, setTotalLaunches] = useState(0);
  const [loading, setLoading] = useState(false);

  return (
    <PageContext.Provider value={{ totalLaunches, loading, setTotalLaunches, setLoading }}>
      {children}
    </PageContext.Provider>
  );
}

export function usePageContext() {
  const context = useContext(PageContext);
  if (!context) {
    throw new Error('usePageContext must be used within PageProvider');
  }
  return context;
}

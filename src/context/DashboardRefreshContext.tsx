"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface DashboardRefreshContextType {
  refreshKey: number;
  triggerRefresh: () => void;
}

const DashboardRefreshContext = createContext<DashboardRefreshContextType | undefined>(undefined);

export function DashboardRefreshProvider({ children }: { children: React.ReactNode }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = useCallback(() => {
    setRefreshKey(prevKey => {
      console.log('Dashboard refresh triggered, new key:', prevKey + 1);
      return prevKey + 1;
    });
  }, []);

  const contextValue = useMemo(() => {
    console.log('DashboardRefreshContext value updated, refreshKey:', refreshKey);
    return { refreshKey, triggerRefresh };
  }, [refreshKey, triggerRefresh]);

  return (
    <DashboardRefreshContext.Provider value={contextValue}>
      {children}
    </DashboardRefreshContext.Provider>
  );
}

export function useDashboardRefresh() {
  const context = useContext(DashboardRefreshContext);
  if (context === undefined) {
    throw new Error('useDashboardRefresh must be used within a DashboardRefreshProvider');
  }
  return context;
}

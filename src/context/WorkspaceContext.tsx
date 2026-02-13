"use client";

import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';

interface WorkspaceContextType {
  workspaceSlug: string | null;
  setWorkspaceSlug: (slug: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspaceSlug, setWorkspaceSlug] = useState<string | null>(null);

  const contextValue = useMemo(() => ({
    workspaceSlug,
    setWorkspaceSlug,
  }), [workspaceSlug]);

  return (
    <WorkspaceContext.Provider value={contextValue}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}

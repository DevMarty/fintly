import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { InspectorMode, SidebarMode } from './types';

type WorkspaceState = {
  sidebarMode: SidebarMode;
  inspectorMode: InspectorMode;

  setSidebarMode: (mode: SidebarMode) => void;
  setInspectorMode: (mode: InspectorMode) => void;
};

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      sidebarMode: 'pinned',
      inspectorMode: 'visible',

      setSidebarMode: (mode) => {
        set({ sidebarMode: mode });
      },

      setInspectorMode: (mode) => {
        set({ inspectorMode: mode });
      },
    }),
    {
      name: 'workspace',
      partialize: (state) => ({
        sidebarMode: state.sidebarMode === 'pinned' ? 'pinned' : 'hidden',
        inspectorMode: state.inspectorMode === 'hidden' ? 'hidden' : 'visible',
      }),
    },
  ),
);

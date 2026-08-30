import { useWorkspaceStore } from '@/entities/workspace';

export function useToggleSidebarPin() {
  const sidebarMode = useWorkspaceStore((state) => state.sidebarMode);
  const setSidebarMode = useWorkspaceStore((state) => state.setSidebarMode);

  const pinned = sidebarMode === 'pinned';

  function toggle() {
    setSidebarMode(pinned ? 'visible' : 'pinned');
  }

  return { pinned, toggle };
}

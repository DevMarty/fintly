import { useWorkspaceStore } from '@/entities/workspace';

export function useShowInspector() {
  const inspectorMode = useWorkspaceStore((state) => state.inspectorMode);
  const setInspectorMode = useWorkspaceStore((state) => state.setInspectorMode);

  const hidden = inspectorMode === 'hidden';

  function show() {
    setInspectorMode('visible');
  }

  return { hidden, show };
}

export function useHideInspector() {
  const setInspectorMode = useWorkspaceStore((state) => state.setInspectorMode);

  function hide() {
    setInspectorMode('hidden');
  }

  return { hide };
}

export function useToggleInspectorExpand() {
  const inspectorMode = useWorkspaceStore((state) => state.inspectorMode);
  const setInspectorMode = useWorkspaceStore((state) => state.setInspectorMode);

  const expanded = inspectorMode === 'expanded';

  function toggle() {
    setInspectorMode(expanded ? 'visible' : 'expanded');
  }

  return { expanded, toggle };
}

import type { ReactNode } from 'react';
import { useEffect } from 'react';

import { useWorkspaceStore } from '@/entities/workspace';
import { WorkspaceLayout } from './workspace-layout';

type SectionWorkspaceProps = {
  sidebar: ReactNode;
  content: ReactNode;
  inspector?: ReactNode;
};

export function SectionWorkspace({ sidebar, content, inspector }: SectionWorkspaceProps) {
  const sidebarMode = useWorkspaceStore((state) => state.sidebarMode);
  const inspectorMode = useWorkspaceStore((state) => state.inspectorMode);

  useEffect(() => {
    const state = useWorkspaceStore.getState();

    if (state.inspectorMode === 'expanded') {
      state.setInspectorMode('visible');
    }
  }, []);

  return (
    <WorkspaceLayout
      sidebar={sidebar}
      inspector={inspector}
      sidebarMode={sidebarMode}
      inspectorMode={inspectorMode}
    >
      {content}
    </WorkspaceLayout>
  );
}

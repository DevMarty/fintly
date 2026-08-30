import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/css';

import type { InspectorMode, SidebarMode } from '@/entities/workspace';

type WorkspaceLayoutProps = {
  sidebar: ReactNode;
  children: ReactNode;
  inspector?: ReactNode;
  sidebarMode: SidebarMode;
  inspectorMode: InspectorMode;
};

export function WorkspaceLayout({
  sidebar,
  children,
  inspector,
  sidebarMode,
  inspectorMode,
}: WorkspaceLayoutProps) {
  const hasInspector = inspector != null;
  const inspectorVisible = hasInspector && inspectorMode !== 'hidden';
  const inspectorExpanded = inspectorVisible && inspectorMode === 'expanded';

  const gridClassName = inspectorExpanded
    ? sidebarMode === 'pinned'
      ? 'grid-cols-[17.5rem_minmax(0,1fr)]'
      : 'grid-cols-[minmax(0,1fr)]'
    : inspectorVisible
      ? sidebarMode === 'pinned'
        ? 'grid-cols-[17.5rem_minmax(0,1fr)_22.5rem]'
        : 'grid-cols-[minmax(0,1fr)_22.5rem]'
      : sidebarMode === 'pinned'
        ? 'grid-cols-[17.5rem_minmax(0,1fr)]'
        : 'grid-cols-[minmax(0,1fr)]';

  return (
    <div className={cn('relative grid h-full min-h-0 min-w-0 overflow-hidden', gridClassName)}>
      <aside
        data-sidebar-reveal-area
        className={cn(
          'h-full min-h-0 w-70 bg-background',
          sidebarMode === 'pinned' && ['relative', 'border-r'],
          sidebarMode !== 'pinned' && ['absolute inset-y-0 left-0 z-40', 'border-r'],
          sidebarMode === 'hidden' && ['-translate-x-full', 'pointer-events-none'],
          sidebarMode === 'visible' && ['translate-x-0', 'pointer-events-auto'],
        )}
      >
        {sidebar}
      </aside>

      {!inspectorExpanded ? (
        <main className="h-full min-h-0 min-w-0 overflow-hidden">{children}</main>
      ) : null}

      {inspectorVisible ? (
        <aside
          className={cn(
            'h-full min-h-0 min-w-0 overflow-hidden bg-background',
            !inspectorExpanded && 'border-l',
          )}
        >
          {inspector}
        </aside>
      ) : null}
    </div>
  );
}

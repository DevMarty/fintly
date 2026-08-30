import type { ReactNode } from 'react';

import { WorkspaceHeader } from './workspace-header';

type WorkspaceInspectorProps = {
  header?: ReactNode;
  headerActions?: ReactNode;
  headerControls?: ReactNode;
  children: ReactNode;
  footerActions?: ReactNode;
};

export function WorkspaceInspector({
  header,
  headerActions,
  headerControls,
  children,
  footerActions,
}: WorkspaceInspectorProps) {
  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col bg-background">
      <WorkspaceHeader actions={headerActions} controls={headerControls}>
        {header}
      </WorkspaceHeader>

      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>

      {footerActions ? (
        <footer className="flex shrink-0 items-center justify-end gap-2 border-t p-3">
          {footerActions}
        </footer>
      ) : null}
    </section>
  );
}

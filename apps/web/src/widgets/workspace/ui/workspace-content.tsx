import type { ReactNode } from 'react';

import { WorkspaceHeader } from './workspace-header';

type WorkspaceContentProps = {
  header?: ReactNode;
  headerActions?: ReactNode;
  headerControls?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export function WorkspaceContent({
  header,
  headerActions,
  headerControls,
  children,
  footer,
}: WorkspaceContentProps) {
  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col bg-background">
      <WorkspaceHeader actions={headerActions} controls={headerControls}>
        {header}
      </WorkspaceHeader>

      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>

      {footer ? <footer className="shrink-0 border-t p-3">{footer}</footer> : null}
    </section>
  );
}

import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/css';

type WorkspaceHeaderProps = {
  children?: ReactNode;
  actions?: ReactNode;
  controls?: ReactNode;
  className?: string;
};

export function WorkspaceHeader({ children, actions, controls, className }: WorkspaceHeaderProps) {
  return (
    <header className={cn('flex h-12 shrink-0 items-center gap-2 border-b px-3', className)}>
      <div className="min-w-0 flex-1">{children}</div>

      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}

      {controls ? <div className="flex shrink-0 items-center gap-1">{controls}</div> : null}
    </header>
  );
}

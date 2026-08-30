import type { PointerEvent, ReactNode } from 'react';

import { cn } from '@/shared/lib/css';

import { useWorkspaceStore } from '@/entities/workspace';

type WorkspaceRevealAreaProps = {
  children: ReactNode;
  className?: string;
};

function isInsideRevealArea(element: Element | null): boolean {
  return element?.closest('[data-sidebar-reveal-area]') !== null;
}

export function WorkspaceRevealArea({ children, className }: WorkspaceRevealAreaProps) {
  function handlePointerOver(event: PointerEvent<HTMLDivElement>) {
    const { sidebarMode, setSidebarMode } = useWorkspaceStore.getState();

    if (sidebarMode === 'pinned') {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (isInsideRevealArea(target)) {
      setSidebarMode('visible');
    }
  }

  function handlePointerOut(event: PointerEvent<HTMLDivElement>) {
    const { sidebarMode, setSidebarMode } = useWorkspaceStore.getState();

    if (sidebarMode !== 'visible') {
      return;
    }

    const nextTarget = event.relatedTarget;

    if (nextTarget instanceof Element && isInsideRevealArea(nextTarget)) {
      return;
    }

    // relatedTarget is often null during click — check element under pointer
    const elementUnderPointer = document.elementFromPoint(event.clientX, event.clientY);

    if (elementUnderPointer instanceof Element && isInsideRevealArea(elementUnderPointer)) {
      return;
    }

    setSidebarMode('hidden');
  }

  return (
    <div
      className={cn(className)}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {children}
    </div>
  );
}

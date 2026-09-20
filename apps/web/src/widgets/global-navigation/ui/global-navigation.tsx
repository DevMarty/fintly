import { NavLink } from 'react-router';
import { LogoutButton } from '@/features/auth/logout';
import { cn } from '@/shared/lib/css';

import { navigationItems } from '../model/navigation-items';

export function GlobalNavigation() {
  return (
    <nav
      data-sidebar-reveal-area
      className="flex h-full w-16 shrink-0 flex-col border-r bg-background"
    >
      <div className="flex h-12 shrink-0 items-center justify-center border-b font-semibold">F</div>

      <div className="flex flex-col gap-1 p-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={false}
            onMouseEnter={() => {
              void item.prefetch?.();
            }}
            className={({ isActive }) =>
              cn(
                'flex h-10 items-center justify-center rounded-md',
                'hover:bg-muted',
                isActive && 'bg-muted',
              )
            }
          >
            <span aria-hidden>{item.icon}</span>

            <span className="sr-only">{item.label}</span>
          </NavLink>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-1 border-t p-2">
        <LogoutButton />
      </div>
    </nav>
  );
}

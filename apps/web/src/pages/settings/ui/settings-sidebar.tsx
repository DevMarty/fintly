import { NavLink } from 'react-router';

import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';
import { cn } from '@/shared/lib/css';
import { ROUTES } from '@/shared/model/routes';

import { SETTINGS_GROUPS } from '../model/settings-groups';

export function SettingsSidebar() {
  return (
    <WorkspaceSidebar header="Настройки" headerControls={<ToggleSidebarPinButton />}>
      <nav className="flex flex-col gap-1 p-2">
        {SETTINGS_GROUPS.map((group) => (
          <NavLink
            key={group.id}
            to={`${ROUTES.SETTINGS}/${group.id}`}
            className={({ isActive }) =>
              cn('rounded-md px-3 py-2 text-sm hover:bg-muted', isActive && 'bg-muted')
            }
          >
            {group.label}
          </NavLink>
        ))}
      </nav>
    </WorkspaceSidebar>
  );
}

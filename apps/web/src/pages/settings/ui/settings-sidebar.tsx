import { useParams } from 'react-router';

import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';

export function SettingsSidebar() {
  const { group } = useParams<{ group?: string }>();

  return (
    <WorkspaceSidebar header="Настройки" headerControls={<ToggleSidebarPinButton />}>
      {group ? <div className="p-4">{group}</div> : null}
    </WorkspaceSidebar>
  );
}

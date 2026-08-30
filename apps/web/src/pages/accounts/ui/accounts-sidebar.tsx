import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';

export function AccountsSidebar() {
  return (
    <WorkspaceSidebar header="Счета" headerControls={<ToggleSidebarPinButton />}>
      {null}
    </WorkspaceSidebar>
  );
}

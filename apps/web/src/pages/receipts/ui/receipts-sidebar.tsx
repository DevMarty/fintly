import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';

export function ReceiptsSidebar() {
  return (
    <WorkspaceSidebar header="Чеки" headerControls={<ToggleSidebarPinButton />}>
      {null}
    </WorkspaceSidebar>
  );
}

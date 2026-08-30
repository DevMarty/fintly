import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import {
  SectionWorkspace,
  WorkspaceContent,
  WorkspaceSidebar,
  WorkspaceSlotBodyPlaceholder,
} from '@/widgets/workspace';

export function SettingsPagePlaceholder() {
  return (
    <SectionWorkspace
      sidebar={
        <WorkspaceSidebar header="Настройки" headerControls={<ToggleSidebarPinButton />}>
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceSidebar>
      }
      content={
        <WorkspaceContent header="Настройки">
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceContent>
      }
    />
  );
}

import {
  HideInspectorButton,
  ShowInspectorButton,
  ToggleInspectorExpandButton,
} from '@/features/workspace/toggle-inspector';
import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import {
  SectionWorkspace,
  WorkspaceContent,
  WorkspaceInspector,
  WorkspaceSidebar,
  WorkspaceSlotBodyPlaceholder,
} from '@/widgets/workspace';

export function AccountsPagePlaceholder() {
  return (
    <SectionWorkspace
      sidebar={
        <WorkspaceSidebar header="Счета" headerControls={<ToggleSidebarPinButton />}>
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceSidebar>
      }
      content={
        <WorkspaceContent header="Счета" headerControls={<ShowInspectorButton />}>
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceContent>
      }
      inspector={
        <WorkspaceInspector
          header="Операция"
          headerControls={
            <>
              <ToggleInspectorExpandButton />
              <HideInspectorButton />
            </>
          }
        >
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceInspector>
      }
    />
  );
}

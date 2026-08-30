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

export function ReceiptsPagePlaceholder() {
  return (
    <SectionWorkspace
      sidebar={
        <WorkspaceSidebar header="Чеки" headerControls={<ToggleSidebarPinButton />}>
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceSidebar>
      }
      content={
        <WorkspaceContent header="Чеки" headerControls={<ShowInspectorButton />}>
          <WorkspaceSlotBodyPlaceholder />
        </WorkspaceContent>
      }
      inspector={
        <WorkspaceInspector
          header="Чек"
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

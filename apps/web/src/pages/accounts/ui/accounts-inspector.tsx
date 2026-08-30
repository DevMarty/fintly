import { useParams } from 'react-router';

import {
  HideInspectorButton,
  ToggleInspectorExpandButton,
} from '@/features/workspace/toggle-inspector';
import { WorkspaceInspector } from '@/widgets/workspace';

export function AccountsInspector() {
  const { operationId } = useParams<{ operationId?: string }>();

  return (
    <WorkspaceInspector
      header="Операция"
      headerControls={
        <>
          <ToggleInspectorExpandButton />
          <HideInspectorButton />
        </>
      }
    >
      <div className="p-4">{operationId ?? '—'}</div>
    </WorkspaceInspector>
  );
}

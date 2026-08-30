import { useParams } from 'react-router';

import { ShowInspectorButton } from '@/features/workspace/toggle-inspector';
import { WorkspaceContent } from '@/widgets/workspace';

export function ReceiptsContent() {
  const { filter } = useParams<{ filter: string }>();

  return (
    <WorkspaceContent header="Чеки" headerControls={<ShowInspectorButton />}>
      <div className="p-4">{filter}</div>
    </WorkspaceContent>
  );
}

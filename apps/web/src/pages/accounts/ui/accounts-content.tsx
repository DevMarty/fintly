import { useParams } from 'react-router';

import { ShowInspectorButton } from '@/features/workspace/toggle-inspector';
import { WorkspaceContent } from '@/widgets/workspace';

export function AccountsContent() {
  const { accountId } = useParams<{ accountId: string }>();

  return (
    <WorkspaceContent header="Счета" headerControls={<ShowInspectorButton />}>
      <div className="p-4">{accountId}</div>
    </WorkspaceContent>
  );
}

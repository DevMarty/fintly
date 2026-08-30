import { useParams } from 'react-router';

import {
  HideInspectorButton,
  ToggleInspectorExpandButton,
} from '@/features/workspace/toggle-inspector';
import { WorkspaceInspector } from '@/widgets/workspace';

export function ReceiptsInspector() {
  const { receiptId } = useParams<{ receiptId?: string }>();

  return (
    <WorkspaceInspector
      header="Чек"
      headerControls={
        <>
          <ToggleInspectorExpandButton />
          <HideInspectorButton />
        </>
      }
    >
      <div className="p-4">{receiptId ?? '—'}</div>
    </WorkspaceInspector>
  );
}

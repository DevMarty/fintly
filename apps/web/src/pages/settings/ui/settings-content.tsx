import { useParams } from 'react-router';

import { WorkspaceContent } from '@/widgets/workspace';

export function SettingsContent() {
  const { group } = useParams<{ group?: string }>();

  return (
    <WorkspaceContent header="Настройки">
      <div className="p-4">{group ?? '—'}</div>
    </WorkspaceContent>
  );
}

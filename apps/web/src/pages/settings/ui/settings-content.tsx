import { useParams } from 'react-router';

import { WorkspaceContent } from '@/widgets/workspace';

import { findSettingsGroup } from '../model/settings-groups';
import { CurrenciesSettings } from './currencies-settings';

export function SettingsContent() {
  const { group } = useParams<{ group?: string }>();
  const settingsGroup = findSettingsGroup(group);

  return (
    <WorkspaceContent header={settingsGroup?.label ?? 'Настройки'}>
      {settingsGroup?.id === 'currencies' ? (
        <CurrenciesSettings />
      ) : (
        <p className="p-4 text-sm text-muted-foreground">Выберите раздел настроек</p>
      )}
    </WorkspaceContent>
  );
}

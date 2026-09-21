import { useQuery } from '@tanstack/react-query';

import { selectShowCurrencySymbol, settingsQuery } from '@/entities/settings';
import { Switch } from '@/shared/ui/switch';

import { useUpdateSettings } from '../model/use-update-settings';

export function ShowCurrencySymbolSwitch() {
  const { data: showCurrencySymbol } = useQuery({
    ...settingsQuery,
    select: selectShowCurrencySymbol,
  });
  const { updateSettings, isPending } = useUpdateSettings();

  if (showCurrencySymbol === undefined) {
    return null;
  }

  return (
    <Switch
      label="Показывать знак валюты вместо кода"
      checked={showCurrencySymbol}
      disabled={isPending}
      onChange={(checked) => updateSettings({ showCurrencySymbol: checked })}
    />
  );
}

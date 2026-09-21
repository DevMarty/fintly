export const SETTINGS_GROUPS = [{ id: 'currencies', label: 'Валюты' }] as const;

export type SettingsGroupId = (typeof SETTINGS_GROUPS)[number]['id'];

export const findSettingsGroup = (id: string | undefined) =>
  SETTINGS_GROUPS.find((group) => group.id === id);

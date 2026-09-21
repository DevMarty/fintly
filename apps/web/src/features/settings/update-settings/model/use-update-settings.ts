import { setSettings } from '@/entities/settings';
import { rqClient } from '@/shared/api/instance';
import type { ApiSchemas } from '@/shared/api/types';

export function useUpdateSettings() {
  const updateMutation = rqClient.useMutation('patch', '/settings', {
    onSuccess: setSettings,
  });

  const updateSettings = (patch: ApiSchemas['UpdateSettingsRequest']) => {
    updateMutation.mutate({ body: patch });
  };

  return { updateSettings, isPending: updateMutation.isPending };
}

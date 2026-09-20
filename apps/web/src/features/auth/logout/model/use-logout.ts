import { useMutation } from '@tanstack/react-query';

import { resetSession } from '@/entities/session';
import { fetchClient } from '@/shared/api/instance';

export function useLogout() {
  const logoutMutation = useMutation({
    mutationFn: () => fetchClient.POST('/auth/logout'),
    onSettled: () => resetSession(),
  });

  return { logout: () => logoutMutation.mutate(), isPending: logoutMutation.isPending };
}

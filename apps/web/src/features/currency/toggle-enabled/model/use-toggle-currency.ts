import { setCurrency } from '@/entities/currency';
import { rqClient } from '@/shared/api/instance';

export function useToggleCurrency() {
  const toggleMutation = rqClient.useMutation('put', '/currencies/{currencyId}/enabled', {
    onSuccess: setCurrency,
  });

  const toggleCurrency = (currencyId: string, enabled: boolean) => {
    toggleMutation.mutate({ params: { path: { currencyId } }, body: { enabled } });
  };

  return { toggleCurrency, isPending: toggleMutation.isPending };
}

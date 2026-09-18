import { logError } from '@/shared/lib/log-error';
import { showErrorToast } from '@/shared/model/toasts';
import { parseApiError } from './errors';

let onUnauthorized = () => {};

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

export function handleGlobalError(error: unknown) {
  const { code, message } = parseApiError(error);

  switch (code) {
    case 'UNAUTHORIZED':
      onUnauthorized();
      return;

    case 'TOO_MANY_REQUESTS':
      showErrorToast('Слишком много запросов. Подождите немного');
      return;

    case 'NETWORK_ERROR':
      showErrorToast('Нет связи с сервером. Проверьте подключение');
      return;

    case 'INTERNAL_ERROR':
    case 'UNKNOWN_ERROR':
      logError(error);
      showErrorToast('Ошибка на сервере. Мы уже разбираемся');
      return;

    default:
      logError(error);
      showErrorToast(message);
  }
}

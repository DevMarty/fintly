import { useEffect } from 'react';
import { useRouteError } from 'react-router';
import { logError } from '@/shared/lib/log-error';

export function ErrorBoundary() {
  const error = useRouteError();

  useEffect(() => {
    logError(error);
  }, [error]);

  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-3 p-8 text-center">
      <p className="text-sm text-muted-foreground">Что-то сломалось. Обновите страницу</p>

      <button
        type="button"
        className="h-9 rounded-md border px-4 text-sm font-medium hover:bg-muted"
        onClick={() => window.location.reload()}
      >
        Обновить
      </button>
    </div>
  );
}

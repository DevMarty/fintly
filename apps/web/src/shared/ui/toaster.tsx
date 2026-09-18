import { cn } from '@/shared/lib/css';
import { useToasts, type ToastType } from '@/shared/model/toasts';

const TOAST_STYLES: Record<ToastType, { icon: string; className: string; iconClassName: string }> =
  {
    error: { icon: '✕', className: 'border-red-500/40', iconClassName: 'text-red-500' },
    success: { icon: '✓', className: 'border-green-500/40', iconClassName: 'text-green-600' },
    warning: { icon: '⚠', className: 'border-amber-500/40', iconClassName: 'text-amber-500' },
    info: { icon: 'ℹ', className: 'border-blue-500/40', iconClassName: 'text-blue-500' },
  };

export function Toaster() {
  const toasts = useToasts((state) => state.toasts);
  const hideToast = useToasts((state) => state.hideToast);

  return (
    <div className="pointer-events-none fixed top-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];

        return (
          <div
            key={toast.id}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-md border border-l-4 bg-background p-3 shadow-lg',
              style.className,
            )}
          >
            <span aria-hidden className={cn('leading-5', style.iconClassName)}>
              {style.icon}
            </span>

            <p className="min-w-0 flex-1 text-sm">{toast.message}</p>

            <button
              type="button"
              aria-label="Закрыть"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              onClick={() => hideToast(toast.id)}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}

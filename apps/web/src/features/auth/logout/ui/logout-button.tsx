import { cn } from '@/shared/lib/css';
import { useLogout } from '../model/use-logout';

export function LogoutButton({ className }: { className?: string }) {
  const { logout, isPending } = useLogout();

  return (
    <button
      type="button"
      disabled={isPending}
      className={cn(
        'flex h-10 items-center justify-center rounded-md hover:bg-muted disabled:opacity-50',
        className,
      )}
      onClick={logout}
    >
      <span aria-hidden>⎋</span>

      <span className="sr-only">Выйти</span>
    </button>
  );
}

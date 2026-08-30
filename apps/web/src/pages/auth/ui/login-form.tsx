const fieldClassName =
  'flex h-10 w-full rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground';

export function LoginForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="login-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          placeholder="admin@gmail.com"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="login-password" className="text-sm font-medium">
          Пароль
        </label>
        <input
          id="login-password"
          type="password"
          placeholder="******"
          className={fieldClassName}
        />
      </div>

      <button
        type="submit"
        className="h-10 w-full rounded-md bg-foreground text-sm font-medium text-background"
      >
        Войти
      </button>
    </form>
  );
}

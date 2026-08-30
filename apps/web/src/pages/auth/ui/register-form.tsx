const fieldClassName =
  'flex h-10 w-full rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground';

export function RegisterForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="register-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          placeholder="admin@gmail.com"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="register-password" className="text-sm font-medium">
          Пароль
        </label>
        <input
          id="register-password"
          type="password"
          placeholder="******"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="register-confirm-password" className="text-sm font-medium">
          Подтвердите пароль
        </label>
        <input
          id="register-confirm-password"
          type="password"
          placeholder="******"
          className={fieldClassName}
        />
      </div>

      <button
        type="submit"
        className="h-10 w-full rounded-md bg-foreground text-sm font-medium text-background"
      >
        Зарегистрироваться
      </button>
    </form>
  );
}

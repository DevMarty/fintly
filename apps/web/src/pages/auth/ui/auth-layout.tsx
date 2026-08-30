import type { ReactNode } from 'react';

type AuthLayoutProps = {
  form: ReactNode;
  title: ReactNode;
  description: ReactNode;
  footerText: ReactNode;
};

export function AuthLayout({ form, title, description, footerText }: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6 rounded-md border border-border p-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {form}

        <p className="text-center text-sm text-muted-foreground [&_a]:underline">{footerText}</p>
      </div>
    </main>
  );
}

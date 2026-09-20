import { useState } from 'react';
import { z } from 'zod';
import { useLogin } from '../model/use-login';

const initialFormState = {
  email: '',
  password: '',
};

const formDataSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof formDataSchema>;

const fieldClassName =
  'flex h-10 w-full rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground';

export function LoginForm() {
  const { login, isPending, errors } = useLogin();
  const [userFormData, setUserFormData] = useState<Partial<FormData>>({});
  const [showErrors, setShowErrors] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const formData = {
    ...initialFormState,
    ...userFormData,
  };

  const validate = () => {
    const result = formDataSchema.safeParse(formData);
    return result.success ? undefined : z.treeifyError(result.error);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (validate()) {
      setShowErrors(true);
      return;
    }

    setSubmittedData(formData);
    login(formData);
  };

  const clientErrors = showErrors ? validate() : undefined;

  const fieldError = (field: keyof FormData) =>
    clientErrors?.properties?.[field]?.errors?.[0] ??
    (submittedData?.[field] === formData[field] ? errors.fields[field]?.[0] : undefined);

  return (
    <form className="space-y-4" noValidate onSubmit={handleSubmit}>
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="admin@gmail.com"
          className={fieldClassName}
          value={formData.email}
          onChange={(event) => setUserFormData((prev) => ({ ...prev, email: event.target.value }))}
        />
        {fieldError('email') ? <p className="text-xs text-red-500">{fieldError('email')}</p> : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium">
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="******"
          className={fieldClassName}
          value={formData.password}
          onChange={(event) =>
            setUserFormData((prev) => ({ ...prev, password: event.target.value }))
          }
        />
        {fieldError('password') ? (
          <p className="text-xs text-red-500">{fieldError('password')}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="h-10 w-full rounded-md bg-foreground text-sm font-medium text-background disabled:opacity-50"
      >
        {isPending ? 'Входим…' : 'Войти'}
      </button>

      {errors.form[0] ? <p className="text-sm text-red-500">{errors.form[0]}</p> : null}
    </form>
  );
}

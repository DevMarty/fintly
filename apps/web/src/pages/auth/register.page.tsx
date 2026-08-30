import { ROUTES } from '@/shared/model/routes';
import { Link } from 'react-router';
import { AuthLayout } from './ui/auth-layout';
import { RegisterForm } from './ui/register-form';

export function RegisterPage() {
  return (
    <AuthLayout
      form={<RegisterForm />}
      title="Регистрация"
      description="Введите ваш email и пароль для регистрации в системе"
      footerText={
        <>
          Уже есть аккаунт? <Link to={ROUTES.LOGIN}>Войти</Link>
        </>
      }
    />
  );
}

export { RegisterPage as Component };

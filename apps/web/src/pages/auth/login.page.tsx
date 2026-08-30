import { ROUTES } from '@/shared/model/routes';
import { AuthLayout } from './ui/auth-layout';
import { Link } from 'react-router';
import { LoginForm } from './ui/login-form';

export function LoginPage() {
  return (
    <AuthLayout
      form={<LoginForm />}
      title="Вход в систему"
      description="Введите ваш email и пароль для входа в систему"
      footerText={
        <>
          Нет аккаунта? <Link to={ROUTES.REGISTER}>Зарегистрироваться</Link>
        </>
      }
    />
  );
}

export { LoginPage as Component };

import { Outlet } from 'react-router';
import { Toaster } from '@/shared/ui/toaster';

export function RootLayout() {
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  );
}

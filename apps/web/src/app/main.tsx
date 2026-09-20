import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { resetSession } from '@/entities/session';
import { enableMocking } from '@/shared/api/mocks';
import { setUnauthorizedHandler } from '@/shared/api/handle-global-error';
import { logError } from '@/shared/lib/log-error';
import './index.css';

async function bootstrap() {
  setUnauthorizedHandler(resetSession);
  await enableMocking();
  const { router } = await import('./router');

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

bootstrap().catch(logError);

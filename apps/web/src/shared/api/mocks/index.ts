export async function enableMocking() {
  if (import.meta.env.PROD) {
    return;
  }

  const { worker } = await import('./browser');

  await worker.start();
}

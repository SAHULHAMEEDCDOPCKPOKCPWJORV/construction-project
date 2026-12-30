export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') { const { assertConfig } = await import('./server/store'); try { assertConfig(); } catch (e) { console.error((e as Error).message); process.exit(1); } }
}

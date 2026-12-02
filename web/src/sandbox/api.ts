import { json } from '../http.ts';

export async function createSandbox() {
  return json<{ id: string }>(await fetch('/api/sandboxes', { method: 'POST' }));
}

export async function fetchSandbox(sandbox: string) {
  return json<{ id: string }>(await fetch(`/api/s/${sandbox}`));
}

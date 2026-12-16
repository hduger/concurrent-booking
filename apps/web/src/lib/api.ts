// Tiny fetch wrapper. All calls go to /api/* which Vite proxies to Express in dev.
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok && res.status !== 503) {
    throw new ApiError(res.status, body?.error ?? res.statusText);
  }
  return body as T;
}

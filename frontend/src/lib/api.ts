
const BASE = "/api";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, body: unknown) {
    super(`API error: ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type JsonBody = unknown;

async function request<T>(
  method: string,
  path: string,
  body?: JsonBody
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: "include",
    headers:
      body === undefined
        ? undefined
        : {
            "Content-Type": "application/json",
          },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new ApiError(res.status, errBody);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export const apiGet = <T>(path: string) =>
  request<T>("GET", path);

export const apiPost = <T>(path: string, body?: JsonBody) =>
  request<T>("POST", path, body);

export const apiPut = <T>(path: string, body?: JsonBody) =>
  request<T>("PUT", path, body);

export const apiDelete = <T>(path: string) =>
  request<T>("DELETE", path);

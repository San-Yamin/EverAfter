import { APPCUBE_CONFIG, assertAppCubeConfig } from "./config";

export class AppCubeHttpError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = "AppCubeHttpError";
    this.status = status;
    this.payload = payload;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
};

export async function appcubeRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  assertAppCubeConfig();

  const { method = "GET", body, signal } = options;

  const res = await fetch(`${APPCUBE_CONFIG.baseUrl}${path}`, {
    method,
    signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${APPCUBE_CONFIG.token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let payload: unknown = null;

  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }

  if (!res.ok) {
    throw new AppCubeHttpError(
      `AppCube request failed with status ${res.status}`,
      res.status,
      payload
    );
  }

  return payload as T;
}
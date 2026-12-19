import { CORS_HEADERS } from "@/shared/utils/cors";

export function proxyResponseHeaders(
  upstream: Response,
  allowedHeaders: readonly string[]
): Headers {
  const headers = new Headers(CORS_HEADERS);
  for (const name of allowedHeaders) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }
  return headers;
}

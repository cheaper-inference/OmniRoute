import { sanitizeVscodeRequest } from "@/app/api/v1/vscode/contextSanitizer";
import { findPathKeySegment, redactPathKey } from "./pathKey";

// Path-token endpoints carry the API key in the URL (by design, for Ollama/VS Code clients that
// cannot send an Authorization header). URLs leak via access logs, proxies, and browser history,
// so we alert the operator once per process when such an endpoint is exercised (Seg4 hardening).
let hasWarnedTokenInUrl = false;

export const __vscodeRawInternals = {
  resetTokenInUrlWarning() {
    hasWarnedTokenInUrl = false;
  },
};

function warnTokenInUrlOnce() {
  if (hasWarnedTokenInUrl) return;
  hasWarnedTokenInUrl = true;
  console.warn(
    "[VSCODE][SECURITY] A path-token endpoint (/api/v1/vscode/raw/[token] or /api/v1/vscode/[token]) " +
      "was used. The API key travels in the request URL and can leak via access logs, proxies, and " +
      "browser history. Prefer the Authorization header where the client supports it."
  );
}

function inferTokenFromVscodePath(request: Request) {
  try {
    const segments = new URL(request.url, "http://localhost").pathname.split("/");
    const keyAt = findPathKeySegment(segments);
    return keyAt === -1 ? null : decodeURIComponent(segments[keyAt].trim());
  } catch {
    return null;
  }
}

/** The request URL with the key segment replaced; everything else stays as the client sent it. */
function urlWithoutPathKey(requestUrl: string): string {
  const url = new URL(requestUrl, "http://localhost");
  const pathname = redactPathKey(url.pathname);
  if (pathname === url.pathname) return requestUrl;
  url.pathname = pathname;
  return url.toString();
}

/**
 * Moves the key of a path-token request to the headers and takes it out of the URL, so the request
 * log and the usage history record a path without it. A route that has to hand the client its own
 * endpoint URLs back must build them from the original request.
 */
export function withPathTokenApiKey(request: Request, token?: string) {
  const resolvedToken = token || inferTokenFromVscodePath(request);
  if (!resolvedToken) return request;

  warnTokenInUrlOnce();

  const headers = new Headers(request.headers);
  const isBlank = (name: string) => !headers.get(name)?.trim();

  if (isBlank("x-api-key")) {
    headers.set("x-api-key", resolvedToken);
  }

  if (isBlank("authorization")) {
    headers.set("authorization", `Bearer ${resolvedToken}`);
  } else if (isBlank("x-goog-api-key")) {
    // The client sent an Authorization of its own (VS Code Copilot does). The path key used to be
    // read from the URL after every header; this is the last header read, so the order holds.
    headers.set("x-goog-api-key", resolvedToken);
  }

  const method = request.method;
  const init: RequestInit & { duplex?: "half" } = {
    method,
    headers,
  };

  if (method !== "GET" && method !== "HEAD") {
    init.body = request.body;
    init.duplex = "half";
  }

  return new Request(urlWithoutPathKey(request.url), init);
}

export async function withSanitizedPathTokenApiKey(request: Request, token?: string) {
  return sanitizeVscodeRequest(withPathTokenApiKey(request, token));
}

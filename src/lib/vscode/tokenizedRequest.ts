import { sanitizeVscodeRequest } from "@/app/api/v1/vscode/contextSanitizer";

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

/** Stands in for the key in the forwarded URL. Same text the API-key audit rows use. */
const PATH_KEY_PLACEHOLDER = "[redacted]";

/** Position of the key segment in a `/vscode/<key>/…`, `/vscode/raw/<key>/…` or
 *  `/vscode/combos/<key>/…` path split on "/", or -1. Empty segments are skipped. */
function findKeySegment(segments: string[]): number {
  const positions = segments.flatMap((segment, index) => (segment.trim() ? [index] : []));
  const vscodeAt = positions.findIndex((index) => segments[index].trim() === "vscode");
  if (vscodeAt === -1) return -1;

  const next = positions[vscodeAt + 1];
  if (next === undefined) return -1;
  const isGroup = ["raw", "combos"].includes(segments[next].trim());
  return isGroup ? (positions[vscodeAt + 2] ?? -1) : next;
}

function inferTokenFromVscodePath(request: Request) {
  try {
    const segments = new URL(request.url, "http://localhost").pathname.split("/");
    const keyAt = findKeySegment(segments);
    return keyAt === -1 ? null : decodeURIComponent(segments[keyAt].trim());
  } catch {
    return null;
  }
}

/** The request URL with the key segment replaced; everything else stays as the client sent it. */
function urlWithoutPathKey(requestUrl: string): string {
  const url = new URL(requestUrl, "http://localhost");
  const segments = url.pathname.split("/");
  const keyAt = findKeySegment(segments);
  if (keyAt === -1) return requestUrl;
  segments[keyAt] = PATH_KEY_PLACEHOLDER;
  url.pathname = segments.join("/");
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

  if (!headers.has("x-api-key")) {
    headers.set("x-api-key", resolvedToken);
  }

  if (!headers.has("authorization")) {
    headers.set("authorization", `Bearer ${resolvedToken}`);
  } else if (!headers.has("x-goog-api-key")) {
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

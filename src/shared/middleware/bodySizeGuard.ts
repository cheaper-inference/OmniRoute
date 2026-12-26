/**
 * Body Size Guard — E-1 Critical Fix
 *
 * Middleware helper that rejects oversized request bodies
 * before they are parsed, preventing OOM from malicious payloads.
 *
 * Usage:
 *   import { checkBodySize, MAX_BODY_BYTES } from "@/shared/middleware/bodySizeGuard";
 *
 *   const rejection = checkBodySize(request);
 *   if (rejection) return rejection;
 *
 * @module shared/middleware/bodySizeGuard
 */

import {
  normalizeRequestBodyLimitMb,
  parseRequestBodyLimitBytes,
  requestBodyLimitMbToBytes,
} from "../constants/bodySize";
import { getCachedBodySizeSettings } from "@/lib/db/readCache";
import { classifyRoute } from "@/server/authz/classify";

/** Larger limit for backup/import routes: 100 MB */
export const MAX_BODY_BYTES_IMPORT = 100 * 1024 * 1024;

/** Larger limit for audio transcription uploads: 100 MB */
export const MAX_BODY_BYTES_AUDIO = 100 * 1024 * 1024;

/** Larger limit for file uploads: 500 MB */
export const MAX_BODY_BYTES_FILE = 500 * 1024 * 1024;

/**
 * Default limit for LLM request payloads: 50 MB. A saved `maxBodySizeMb` replaces it, up or down;
 * without one, this stays the floor so long-context agent payloads keep working.
 */
export const MAX_BODY_BYTES_LLM_API = 50 * 1024 * 1024;

/** Fixed limit for the loopback-only Video Bridge extraction broker: 50 MB. */
export const MAX_BODY_BYTES_VIDEO_BRIDGE_BROKER = 50 * 1024 * 1024;

/**
 * Media (image generate / edit / upscale / video) is not capped by OmniRoute.
 * JSON + base64 inflates payloads by roughly 33%, and provider limits vary by model,
 * so the provider should decide whether a media request is too large.
 */
export const MAX_BODY_BYTES_MEDIA = Number.POSITIVE_INFINITY;

/** @deprecated Use MAX_BODY_BYTES_MEDIA — kept as alias for any external imports. */
export const MAX_BODY_BYTES_IMAGE_EDIT = MAX_BODY_BYTES_MEDIA;

/** Configured limit — reads from env or falls back to 10 MB */
export const MAX_BODY_BYTES = parseRequestBodyLimitBytes(process.env.MAX_BODY_SIZE_BYTES);

type BodySizeRule = {
  prefix: string;
  limit: number;
  exactPath?: boolean;
  fixedLimit?: boolean;
  /** A saved `maxBodySizeMb` replaces this limit instead of only raising it. */
  savedLimitWins?: boolean;
};

const ROUTE_LIMITS: BodySizeRule[] = [
  {
    prefix: "/api/modality-bridge/video/extract",
    limit: MAX_BODY_BYTES_VIDEO_BRIDGE_BROKER,
    exactPath: true,
    fixedLimit: true,
  },
  { prefix: "/api/db-backups/import", limit: MAX_BODY_BYTES_IMPORT },
  { prefix: "/api/v1/chat/completions", limit: MAX_BODY_BYTES_LLM_API, savedLimitWins: true },
  { prefix: "/api/v1/responses", limit: MAX_BODY_BYTES_LLM_API, savedLimitWins: true },
  { prefix: "/api/v1/messages", limit: MAX_BODY_BYTES_LLM_API, savedLimitWins: true },
  { prefix: "/api/v1/completions", limit: MAX_BODY_BYTES_LLM_API, savedLimitWins: true },
  // Gemini-native routes carry the same base64 file payloads as chat (gemini-cli sends up to 20 MB).
  { prefix: "/api/v1beta", limit: MAX_BODY_BYTES_LLM_API, savedLimitWins: true },
  { prefix: "/api/v1/images", limit: MAX_BODY_BYTES_MEDIA },
  { prefix: "/api/v1/videos", limit: MAX_BODY_BYTES_MEDIA },
  { prefix: "/api/v1/fal/run", limit: MAX_BODY_BYTES_MEDIA },
  { prefix: "/api/v1/audio/transcriptions", limit: MAX_BODY_BYTES_AUDIO },
  { prefix: "/api/v1/files", limit: MAX_BODY_BYTES_FILE },
];

const PROVIDER_IMAGE_GENERATION_ROUTE = /^\/api\/v1\/providers\/[^/]+\/images\/generations(?:\/|$)/;

export function getConfiguredBodySizeLimitBytes(settings?: Record<string, unknown>): number {
  const configuredMb = normalizeRequestBodyLimitMb(settings?.maxBodySizeMb);
  return configuredMb === null ? MAX_BODY_BYTES : requestBodyLimitMbToBytes(configuredMb);
}

/**
 * The limit an operator actually saved, in bytes, or null. `settings.maxBodySizeMb` cannot answer
 * this: getSettings() fills it with the default when nothing was saved. See
 * getCachedBodySizeSettings(), which adds `savedMaxBodySizeMb`.
 */
export function getSavedBodySizeLimitBytes(settings?: Record<string, unknown>): number | null {
  const savedMb = normalizeRequestBodyLimitMb(settings?.savedMaxBodySizeMb);
  return savedMb === null ? null : requestBodyLimitMbToBytes(savedMb);
}

/**
 * Resolve the body size limit for a request path.
 */
export function getBodySizeLimit(pathname: string, settings?: Record<string, unknown>): number {
  const configuredLimit = getConfiguredBodySizeLimitBytes(settings);
  if (PROVIDER_IMAGE_GENERATION_ROUTE.test(pathname)) {
    return Math.max(MAX_BODY_BYTES_MEDIA, configuredLimit);
  }
  const customRule = ROUTE_LIMITS.find((rule) =>
    rule.exactPath ? pathname === rule.prefix : pathname.startsWith(rule.prefix)
  );
  if (!customRule) return configuredLimit;
  const savedLimit = customRule.savedLimitWins ? getSavedBodySizeLimitBytes(settings) : null;
  if (savedLimit !== null) return savedLimit;
  return customRule.fixedLimit ? customRule.limit : Math.max(customRule.limit, configuredLimit);
}

/**
 * Check Content-Length header against the configured limit.
 * Returns a 413 Response if the body is too large, or null if OK.
 */
export function checkBodySize(request: Request, limit: number = MAX_BODY_BYTES): Response | null {
  const contentLength = request.headers.get("content-length");

  if (contentLength) {
    const bytes = Number.parseInt(contentLength, 10);
    if (!Number.isNaN(bytes) && bytes > limit) return bodyTooLargeResponse(limit);
  }

  return null;
}

/** The 413 answer for a body over `limit`, whether it was refused by header or by bytes read. */
export function bodyTooLargeResponse(limit: number): Response {
  return new Response(
    JSON.stringify({
      error: {
        message: `Request body too large. Maximum allowed: ${formatBytes(limit)}`,
        type: "payload_too_large",
        code: "PAYLOAD_TOO_LARGE",
      },
    }),
    {
      status: 413,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}

export class RequestBodyTooLargeError extends Error {
  constructor(readonly limit: number) {
    super(`Request body exceeds ${formatBytes(limit)}`);
    this.name = "RequestBodyTooLargeError";
  }
}

/**
 * Read a request body while enforcing the actual streamed byte count. This closes the gap left by
 * Content-Length-only admission for chunked or deliberately mislabelled requests.
 */
export async function readRequestBodyWithLimit(
  request: Request,
  limit: number
): Promise<Uint8Array<ArrayBuffer>> {
  const declaredLength = Number.parseInt(request.headers.get("content-length") || "", 10);
  if (!Number.isNaN(declaredLength) && declaredLength > limit) {
    throw new RequestBodyTooLargeError(limit);
  }
  if (!request.body) return new Uint8Array(0);

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        // Do not await: on a cloned request (the prompt guard reads a clone) the cancel promise
        // settles only when both tee branches are cancelled, so awaiting it would never return.
        void reader.cancel("request body too large").catch(() => {});
        throw new RequestBodyTooLargeError(limit);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const output = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return output;
}

/**
 * Read a route's body against the limit for its own path and the saved settings. The path goes
 * through the same alias normalization the admission step uses, so `/v1/...` and `/api/v1/...`
 * get the same limit. Throws RequestBodyTooLargeError.
 */
export async function readRouteBodyBytes(request: Request): Promise<Uint8Array<ArrayBuffer>> {
  let settings: Record<string, unknown> | undefined;
  try {
    settings = await getCachedBodySizeSettings();
  } catch {
    settings = undefined;
  }
  const { normalizedPath } = classifyRoute(new URL(request.url).pathname, request.method);
  return readRequestBodyWithLimit(request, getBodySizeLimit(normalizedPath, settings));
}

/** Parse a JSON body read through the streamed byte counter. Throws SyntaxError on bad JSON. */
export function parseJsonBytes(bytes: Uint8Array): unknown {
  return JSON.parse(new TextDecoder().decode(bytes));
}

/**
 * Read a route's JSON body under its route limit. Returns the parsed body, or the Response that
 * `onError` builds for a too-large or invalid body.
 */
export async function readRouteJsonBody(
  request: Request,
  onError: (tooLarge: boolean) => Response
): Promise<any> {
  try {
    return parseJsonBytes(await readRouteBodyBytes(request));
  } catch (error) {
    return onError(error instanceof RequestBodyTooLargeError);
  }
}

/** Format bytes as human-readable string */
function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(0)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${bytes} bytes`;
}

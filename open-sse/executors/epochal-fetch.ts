/**
 * Epochal Web Fetch Executor
 *
 * Fetches a URL through the Epochal Live Fetch API (same key as epochal-search).
 * POST https://api.epochal.com/v1/fetch with `x-api-key`, `url` and `max_characters`.
 * Response: `status` ("success" or "error"), `content` (Markdown), `final_url`,
 * `title`, `description` and `truncated`.
 *
 * Markdown only, so other OmniRoute fetch formats are rejected with 400 before any
 * network call. Content is capped at 100,000 characters. A `status: "error"` payload
 * is a failed fetch (502), not content; non-2xx upstream statuses pass through so
 * 401/402/429 keep their normal error/fallback handling.
 *
 * The key only ever goes to the fixed Epochal host and redirects are refused.
 * Docs: https://docs.epochal.com/reference/fetch
 */

import { buildErrorBody } from "../utils/error.ts";
import { EPOCHAL_FETCH_URL, EPOCHAL_SEARCH_PROVIDER_ID } from "../config/epochal.ts";
import type { WebFetchResult, WebFetchFormat, WebFetchCredentials } from "../handlers/webFetch.ts";

const EPOCHAL_TIMEOUT_MS = 30_000;
export const EPOCHAL_FETCH_MAX_CHARACTERS = 100_000;

interface EpochalFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

/** Build a failed WebFetchResult carrying a sanitized error body. */
function fail(status: number, message: string): WebFetchResult {
  const body = buildErrorBody(status, message);
  return { success: false, status, error: body.error.message };
}

/** Narrow a string field to a non-blank value. */
const nonEmptyString = (value: unknown): string | null =>
  typeof value === "string" && value.trim().length > 0 ? value : null;

/** Narrow a final_url to a parseable HTTP(S) URL, else null. */
function httpUrl(value: unknown): string | null {
  const text = nonEmptyString(value);
  if (!text || !/^https?:\/\//i.test(text) || !URL.canParse(text)) return null;
  return text;
}

/** True for timeout and abort errors raised by the controller or caller. */
const isAbort = (err: unknown): boolean =>
  err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");

/** Map a parsed Epochal success payload to a WebFetchResult (capped, final URL preserved). */
function buildFetchResult(
  url: string,
  payload: Record<string, unknown>,
  includeMetadata: boolean
): WebFetchResult {
  const raw = typeof payload.content === "string" ? payload.content : "";
  if (payload.status === "error") {
    return fail(502, "Epochal could not read the requested URL");
  }
  if (!raw.trim()) return fail(502, "Epochal returned no extractable content");

  const truncated = payload.truncated === true || raw.length > EPOCHAL_FETCH_MAX_CHARACTERS;
  const content = raw.slice(0, EPOCHAL_FETCH_MAX_CHARACTERS);
  const finalUrl = httpUrl(payload.final_url) ?? url;
  return {
    success: true,
    data: {
      provider: EPOCHAL_SEARCH_PROVIDER_ID,
      url: finalUrl,
      content,
      links: [],
      metadata: includeMetadata
        ? {
            title: nonEmptyString(payload.title),
            description: nonEmptyString(payload.description),
            ...(truncated ? { truncated: true } : {}),
          }
        : null,
      screenshot_url: null,
    },
  };
}

/** Map a thrown fetch error: timeouts and aborts to 504, everything else to 502. */
function mapFetchError(err: unknown): WebFetchResult {
  if (isAbort(err)) return fail(504, "Epochal Fetch timed out");
  return fail(502, "Epochal Fetch request failed");
}

const ACCOUNT_403_TYPES = new Set(["spend_limit_reached", "organization_suspended"]);

/**
 * Keep Epochal `403` statuses unless the JSON error type is an account-level limit
 * (`spend_limit_reached`, `organization_suspended`), which remaps to `402` so the
 * fetch auto-select pool can fall through. URL blocks (`url_not_allowed`) stay 403.
 */
function mapEpochalErrorStatus(status: number, text: string): number {
  if (status !== 403) return status;
  try {
    const type = (JSON.parse(text) as { error?: { type?: unknown } } | null)?.error?.type;
    if (typeof type === "string" && ACCOUNT_403_TYPES.has(type)) return 402;
  } catch {
    // Non-JSON error body: keep the upstream 403.
  }
  return status;
}

/**
 * Execute an Epochal Live Fetch request.
 * @param opts - URL, requested format, metadata flag and API key credentials.
 */
export async function epochalFetch(opts: EpochalFetchOptions): Promise<WebFetchResult> {
  const { url, format, includeMetadata, credentials } = opts;

  if (!credentials.apiKey) return fail(401, "Epochal API key required");
  if (format !== "markdown") {
    return fail(
      400,
      `Provider '${EPOCHAL_SEARCH_PROVIDER_ID}' only supports format 'markdown', got '${String(format)}'`
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    const err = new Error(`epochal-fetch timeout after ${EPOCHAL_TIMEOUT_MS}ms`);
    err.name = "TimeoutError";
    controller.abort(err);
  }, EPOCHAL_TIMEOUT_MS);

  try {
    const response = await fetch(EPOCHAL_FETCH_URL, {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-api-key": credentials.apiKey,
        // Require a live read and no stale-on-error copy: a failed live read comes back
        // as status:"error" (unbilled upstream) and maps to a non-retryable 502, so the
        // pool reports this provider's error instead of falling back.
        "Cache-Control": "max-age=0, stale-if-error=0",
      },
      body: JSON.stringify({ url, max_characters: EPOCHAL_FETCH_MAX_CHARACTERS }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      const mappedStatus = mapEpochalErrorStatus(response.status, text);
      return fail(mappedStatus, `Epochal Fetch returned HTTP ${response.status}`);
    }
    const payload = (await response.json()) as Record<string, unknown> | null;
    if (!payload || typeof payload !== "object") {
      return fail(502, "Epochal Fetch returned an invalid response");
    }
    return buildFetchResult(url, payload, includeMetadata);
  } catch (err: unknown) {
    return mapFetchError(err);
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Olostep Web Fetch Executor
 *
 * Fetches a URL through the Olostep Scrape API (same key as olostep-search).
 * POST https://api.olostep.com/v1/scrapes with a Bearer key, `url_to_scrape` and
 * `formats: ["markdown"]` (or `["html"]`). Response: `result.markdown_content` /
 * `result.html_content`, plus `result.page_metadata`.
 *
 * Markdown and HTML only, so other OmniRoute fetch formats are rejected with 400
 * before any network call. Content is capped at 100,000 characters.
 *
 * The key only ever goes to the fixed Olostep host and redirects are refused.
 * Docs: https://docs.olostep.com/features/scrapes
 */

import { sanitizeErrorMessage, buildErrorBody } from "../utils/error.ts";
import { OLOSTEP_API_BASE, OLOSTEP_SEARCH_PROVIDER_ID } from "../config/olostep.ts";
import type { WebFetchResult, WebFetchFormat, WebFetchCredentials } from "../handlers/webFetch.ts";

const OLOSTEP_SCRAPE_URL = `${OLOSTEP_API_BASE}/v1/scrapes`;
const OLOSTEP_TIMEOUT_MS = 60_000;
export const OLOSTEP_FETCH_MAX_CHARACTERS = 100_000;

interface OlostepFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

function fail(status: number, message: string): WebFetchResult {
  const body = buildErrorBody(status, message);
  return { success: false, status, error: body.error.message };
}

const nonEmptyString = (value: unknown): string | null =>
  typeof value === "string" && value.trim().length > 0 ? value : null;

async function readUpstreamError(response: Response): Promise<string> {
  const raw = await response.text().catch(() => "");
  let message = "";
  try {
    const parsed = JSON.parse(raw) as { detail?: unknown; title?: unknown; message?: unknown };
    message =
      nonEmptyString(parsed?.detail) ??
      nonEmptyString(parsed?.title) ??
      nonEmptyString(parsed?.message) ??
      "";
  } catch {
    message = raw;
  }
  return sanitizeErrorMessage(
    `Olostep error ${response.status}: ${message || `HTTP ${response.status}`}`
  );
}

/**
 * Execute an Olostep scrape request.
 */
export async function olostepFetch(opts: OlostepFetchOptions): Promise<WebFetchResult> {
  const { url, format, includeMetadata, credentials } = opts;

  if (!credentials.apiKey) return fail(401, "Olostep API key required");
  if (format !== "markdown" && format !== "html") {
    return fail(
      400,
      `Provider '${OLOSTEP_SEARCH_PROVIDER_ID}' only supports formats 'markdown' and 'html', got '${String(format)}'`
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    const err = new Error(`olostep-fetch timeout after ${OLOSTEP_TIMEOUT_MS}ms`);
    err.name = "TimeoutError";
    controller.abort(err);
  }, OLOSTEP_TIMEOUT_MS);

  try {
    const response = await fetch(OLOSTEP_SCRAPE_URL, {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${credentials.apiKey}`,
      },
      body: JSON.stringify({ url_to_scrape: url, formats: [format] }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return fail(response.status, await readUpstreamError(response));
    }

    const payload = ((await response.json()) ?? {}) as { result?: Record<string, unknown> };
    const result = payload.result && typeof payload.result === "object" ? payload.result : {};
    const raw = result[`${format}_content`];
    if (typeof raw !== "string" || !raw.trim()) {
      return fail(502, "Olostep returned no extractable content");
    }

    const truncated = raw.length > OLOSTEP_FETCH_MAX_CHARACTERS;
    const content = truncated ? raw.slice(0, OLOSTEP_FETCH_MAX_CHARACTERS) : raw;
    const pageMetadata =
      result.page_metadata && typeof result.page_metadata === "object"
        ? (result.page_metadata as Record<string, unknown>)
        : {};

    return {
      success: true,
      data: {
        provider: OLOSTEP_SEARCH_PROVIDER_ID,
        url,
        content,
        links: [],
        metadata: includeMetadata
          ? {
              title: nonEmptyString(pageMetadata.title),
              description: nonEmptyString(pageMetadata.description),
              ...(truncated ? { truncated: true } : {}),
            }
          : null,
        screenshot_url: null,
      },
    };
  } catch (err: unknown) {
    // The abort reason above is named "TimeoutError"; an external abort surfaces as
    // "AbortError". Both must reach the 504 branch.
    if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
      return fail(504, "Olostep request timed out");
    }
    const msg =
      err instanceof Error ? sanitizeErrorMessage(err.message) : sanitizeErrorMessage(String(err));
    return fail(502, msg);
  } finally {
    clearTimeout(timeoutId);
  }
}

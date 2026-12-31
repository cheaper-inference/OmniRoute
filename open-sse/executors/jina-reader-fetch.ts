/**
 * Jina Reader Web Fetch Executor
 *
 * Fetches content from a URL using the Jina Reader API.
 * GET https://r.jina.ai/{url}
 *
 * Reader allows 20 requests/min without a key and 500 with a standard key.
 * A new key gets a one-time grant of 10 million tokens, shared across Jina APIs.
 * Limits: https://jina.ai/api-dashboard/pricing/
 * Docs: https://jina.ai/reader/
 */

import { sanitizeErrorMessage, buildErrorBody } from "../utils/error.ts";
import type { WebFetchResult, WebFetchFormat, WebFetchCredentials } from "../handlers/webFetch.ts";

const JINA_READER_BASE = "https://r.jina.ai";
const JINA_TIMEOUT_MS = 30_000;

interface JinaReaderFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

function parseReaderData(
  json: Record<string, unknown>,
  format: WebFetchFormat,
  includeMetadata: boolean
) {
  const responseData = (json.data as Record<string, unknown> | null) ?? {};
  const content = String(responseData.content ?? responseData.text ?? "");

  let metadata: { title: string | null; description: string | null } | null = null;
  if (includeMetadata) {
    metadata = {
      title: responseData.title != null ? String(responseData.title) : null,
      description: responseData.description != null ? String(responseData.description) : null,
    };
  }

  let links: string[] = [];
  if (format === "links") {
    const rawLinks = responseData.links;
    links = Array.isArray(rawLinks) ? rawLinks.map((l) => String(l)) : [];
  }
  return { content, links, metadata };
}

/**
 * Execute a Jina Reader fetch request.
 * Jina Reader uses a URL-based approach: GET https://r.jina.ai/<url>
 */
export async function jinaReaderFetch(opts: JinaReaderFetchOptions): Promise<WebFetchResult> {
  const { url, format, includeMetadata, credentials } = opts;

  if (!credentials.apiKey) {
    const body = buildErrorBody(401, "Jina Reader API key required");
    return { success: false, status: 401, error: body.error.message };
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${credentials.apiKey}`,
    Accept: "application/json",
    "X-Return-Format": format === "html" ? "html" : "markdown",
  };

  if (includeMetadata) {
    headers["X-With-Generated-Alt"] = "true";
  }

  if (format === "links") {
    headers["X-Gather-All-Links-At-The-End"] = "true";
  }

  const encodedUrl = encodeURIComponent(url);
  const requestUrl = `${JINA_READER_BASE}/${encodedUrl}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), JINA_TIMEOUT_MS);

  try {
    const response = await fetch(requestUrl, {
      method: "GET",
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      const rawError = await response.text().catch(() => `HTTP ${response.status}`);
      const msg = sanitizeErrorMessage(`Jina Reader error ${response.status}: ${rawError}`);
      const body = buildErrorBody(response.status, msg);
      return { success: false, status: response.status, error: body.error.message };
    }

    // Jina Reader returns JSON with data.content or plain text
    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? parseReaderData((await response.json()) as Record<string, unknown>, format, includeMetadata)
      : { content: await response.text(), links: [], metadata: null };

    return {
      success: true,
      data: {
        provider: "jina-reader",
        url,
        ...payload,
        screenshot_url: null,
      },
    };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      const body = buildErrorBody(504, "Jina Reader request timed out");
      return { success: false, status: 504, error: body.error.message };
    }
    const msg =
      err instanceof Error ? sanitizeErrorMessage(err.message) : sanitizeErrorMessage(String(err));
    const body = buildErrorBody(502, msg);
    return { success: false, status: 502, error: body.error.message };
  } finally {
    clearTimeout(timeoutId);
  }
}

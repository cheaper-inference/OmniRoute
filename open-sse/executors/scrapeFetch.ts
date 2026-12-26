import { buildErrorBody, sanitizeErrorMessage } from "../utils/error.ts";
import { isJsonObject, type JsonObject } from "../utils/kieTask.ts";
import type { WebFetchCredentials, WebFetchFormat, WebFetchResult } from "../handlers/webFetch.ts";

const SCRAPE_TIMEOUT_MS = 30_000;

export interface ScrapeFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

interface ScrapeApi {
  provider: string;
  name: string;
  endpoint: string;
  /** The documented error text. Nothing else from a refused answer reaches the caller. */
  errorField: string;
  /** The page inside an HTTP 200 answer, or our message when that answer is a failure. */
  readPage: (answer: JsonObject) => JsonObject | string;
}

function fail(status: number, message: string): WebFetchResult {
  return { success: false, status, error: buildErrorBody(status, message).error.message };
}

function parseObject(raw: string): JsonObject {
  try {
    const parsed: unknown = JSON.parse(raw);
    return isJsonObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

const text = (value: unknown): string | null =>
  typeof value === "string" && value.trim() ? value : null;

const toImageUrl = (image: string): string =>
  image.startsWith("data:") ? image : `data:image/png;base64,${image}`;

function toResult(
  { provider, name, readPage }: ScrapeApi,
  { url, format, includeMetadata }: ScrapeFetchOptions,
  answer: JsonObject
): WebFetchResult {
  const page = readPage(answer);
  if (typeof page === "string") return fail(502, page);
  const links = Array.isArray(page.links) ? page.links.map(String) : null;
  const content = format === "links" ? links && JSON.stringify(links) : text(page[format]);
  if (!content) return fail(502, `${name} returned no ${format} content`);
  const metadata = isJsonObject(page.metadata) ? page.metadata : {};
  return {
    success: true,
    data: {
      provider,
      url,
      content: format === "screenshot" ? "" : content,
      links: links ?? [],
      metadata: includeMetadata
        ? { title: text(metadata.title), description: text(metadata.description) }
        : null,
      screenshot_url: format === "screenshot" ? toImageUrl(content) : null,
    },
  };
}

/** Reads one page through a scrape API that takes { url, formats } and a bearer key. */
export async function scrapeFetch(
  api: ScrapeApi,
  options: ScrapeFetchOptions
): Promise<WebFetchResult> {
  const { name, endpoint, errorField } = api;
  const { url, format, credentials } = options;
  if (!credentials.apiKey) return fail(401, `${name} API key required`);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${credentials.apiKey}`,
      },
      body: JSON.stringify({ url, formats: [format] }),
      signal: AbortSignal.timeout(SCRAPE_TIMEOUT_MS),
    });
    const answer = parseObject(await response.text());
    if (!response.ok) {
      const detail = sanitizeErrorMessage(answer[errorField] ?? "").slice(0, 300);
      const summary = `${name} could not read the page (HTTP ${response.status})`;
      return fail(response.status, detail ? `${summary}: ${detail}` : summary);
    }
    return toResult(api, options, answer);
  } catch (error) {
    // The TLS client route reports a timeout as an AbortError.
    if (error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name)) {
      return fail(504, `${name} request timed out`);
    }
    return fail(502, `${name} request failed: ${sanitizeErrorMessage(error)}`);
  }
}

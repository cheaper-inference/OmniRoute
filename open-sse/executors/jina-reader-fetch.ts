/**
 * Jina Reader Web Fetch Executor
 *
 * Fetches content from a URL using the Jina Reader API.
 * GET https://r.jina.ai/{url}
 *
 * With a key the request carries `Authorization: Bearer <key>` (free tier: 1M
 * fetches/month). Without one it runs on Jina's anonymous tier (lower per-IP
 * rate limits); the route only reaches this path for an explicit
 * `provider: "jina-reader"` request (ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS).
 *
 * Jina answers HTTP 200 even when the TARGET site refused it: a block page
 * reports `data.httpStatus` (JSON) or a `Warning: Target URL returned error N`
 * header line (text), and a CAPTCHA wall reports a "requiring CAPTCHA" warning.
 * Those are mapped to a 422 with a fixed message, as Parallel Extract does: it
 * is the requested page's fault, not the Jina connection's, and the block page
 * must not be returned as the fetched content. Detection approach adapted from
 * Agent Reach (https://github.com/Panniantong/Agent-Reach, MIT).
 *
 * Docs: https://jina.ai/reader/
 */

import { sanitizeErrorMessage, buildErrorBody } from "../utils/error.ts";
import type {
  WebFetchResult,
  WebFetchFormat,
  WebFetchCredentials,
  WebFetchResponse,
} from "../handlers/webFetch.ts";

const JINA_READER_BASE = "https://r.jina.ai";
const JINA_TIMEOUT_MS = 30_000;

/** How much of the page is scanned for challenge markers. */
const ANTIBOT_SCAN_CHARS = 4096;
const TARGET_ERROR_RE = /Target URL returned error (\d{3})/i;
const CAPTCHA_WARNING_RE = /requiring captcha/i;
const CLOUDFLARE_BLOCK_TITLE = "attention required! | cloudflare";
const CHALLENGE_MARKERS = [
  "just a moment...",
  "performing security verification",
  CLOUDFLARE_BLOCK_TITLE,
] as const;
const MIN_TARGET_ERROR_STATUS = 400;

interface JinaReaderFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

/** The parts of a Jina Reader answer that decide whether the target page is usable. */
export interface JinaPageSignals {
  content: string;
  title: string | null;
  /** HTTP status the target site answered Jina with, when Jina reports it. */
  httpStatus: number | null;
  /** Jina's warning text (JSON `data.warning`, or the text format's `Warning:` lines). */
  warning: string;
}

interface JinaPage extends JinaPageSignals {
  description: string | null;
  links: string[];
  /** Only the JSON answer carries title/description metadata; text mode reports none. */
  hasMetadata: boolean;
}

function fail(status: number, message: string): WebFetchResult {
  const body = buildErrorBody(status, message);
  return { success: false, status, error: body.error.message };
}

function nullableString(value: unknown): string | null {
  return value != null ? String(value) : null;
}

function targetErrorStatus(signals: JinaPageSignals): number | null {
  if (signals.httpStatus !== null && signals.httpStatus >= MIN_TARGET_ERROR_STATUS) {
    return signals.httpStatus;
  }
  const match = TARGET_ERROR_RE.exec(signals.warning);
  const parsed = match ? Number(match[1]) : null;
  return parsed !== null && parsed >= MIN_TARGET_ERROR_STATUS ? parsed : null;
}

function isChallengePage(signals: JinaPageSignals): boolean {
  const sample =
    `${signals.title ?? ""}\n${signals.content.slice(0, ANTIBOT_SCAN_CHARS)}`.toLowerCase();
  const cloudflareBlock =
    sample.includes(CLOUDFLARE_BLOCK_TITLE) &&
    (sample.includes("ray id") || sample.includes("/cdn-cgi/challenge-platform/"));
  if (cloudflareBlock) return true;
  if (!CAPTCHA_WARNING_RE.test(signals.warning)) return false;
  // The CAPTCHA warning alone is a "maybe": keep pages that still carry real content.
  return signals.content.trim() === "" || CHALLENGE_MARKERS.some((m) => sample.includes(m));
}

/** Why the target page cannot be used as fetched content, or null for a real page. */
export function describeBlockedJinaPage(signals: JinaPageSignals): string | null {
  const status = targetErrorStatus(signals);
  if (status !== null) {
    return `Jina Reader could not read the page: the target page returned HTTP ${status}`;
  }
  if (isChallengePage(signals)) {
    return "Jina Reader could not read the page: the target page is behind a CAPTCHA or anti-bot challenge";
  }
  return null;
}

function buildHeaders(
  format: WebFetchFormat,
  includeMetadata: boolean,
  apiKey: string | undefined
): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-Return-Format": format === "html" ? "html" : "markdown",
  };
  // No key → Jina's anonymous tier: simply omit the Authorization header.
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  if (includeMetadata) headers["X-With-Generated-Alt"] = "true";
  if (format === "links") headers["X-Gather-All-Links-At-The-End"] = "true";
  return headers;
}

/** With `X-Return-Format: html` Jina puts the page in `data.html`, not `data.content`. */
function jsonPageContent(data: Record<string, unknown>, format: WebFetchFormat): string {
  const htmlContent = format === "html" ? data.html : undefined;
  return String(htmlContent ?? data.content ?? data.text ?? "");
}

function parseJsonPage(json: Record<string, unknown>, format: WebFetchFormat): JinaPage {
  const data = (json.data as Record<string, unknown> | null) ?? {};
  const rawLinks = data.links;
  return {
    content: jsonPageContent(data, format),
    title: nullableString(data.title),
    description: nullableString(data.description),
    links: Array.isArray(rawLinks) ? rawLinks.map((l) => String(l)) : [],
    httpStatus: typeof data.httpStatus === "number" ? data.httpStatus : null,
    warning: typeof data.warning === "string" ? data.warning : "",
    hasMetadata: true,
  };
}

/** Text format: `Title:` / `Warning:` header lines come before `Markdown Content:`. */
function parseTextPage(text: string): JinaPage {
  const head = text.slice(0, ANTIBOT_SCAN_CHARS).split("Markdown Content:")[0];
  const lines = head.split("\n");
  const titleLine = lines.find((line) => line.startsWith("Title:"));
  const warning = lines
    .filter((line) => line.startsWith("Warning:"))
    .map((line) => line.slice("Warning:".length).trim())
    .join("\n");
  return {
    content: text,
    title: titleLine ? titleLine.slice("Title:".length).trim() : null,
    description: null,
    links: [],
    httpStatus: null,
    warning,
    hasMetadata: false,
  };
}

function toFetchResponse(
  url: string,
  page: JinaPage,
  format: WebFetchFormat,
  includeMetadata: boolean
): WebFetchResponse {
  return {
    provider: "jina-reader",
    url,
    content: page.content,
    links: format === "links" ? page.links : [],
    metadata:
      includeMetadata && page.hasMetadata
        ? { title: page.title, description: page.description }
        : null,
    screenshot_url: null,
  };
}

async function readPage(response: Response, format: WebFetchFormat): Promise<JinaPage> {
  // Jina Reader returns JSON (data.content, or data.html for the html format) or plain text
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return parseJsonPage((await response.json()) as Record<string, unknown>, format);
  }
  return parseTextPage(await response.text());
}

function toErrorResult(err: unknown): WebFetchResult {
  if (err instanceof Error && err.name === "AbortError") {
    return fail(504, "Jina Reader request timed out");
  }
  const msg =
    err instanceof Error ? sanitizeErrorMessage(err.message) : sanitizeErrorMessage(String(err));
  return fail(502, msg);
}

/**
 * Execute a Jina Reader fetch request.
 * Jina Reader uses a URL-based approach: GET https://r.jina.ai/<url>
 */
export async function jinaReaderFetch(opts: JinaReaderFetchOptions): Promise<WebFetchResult> {
  const { url, format, includeMetadata, credentials } = opts;
  const headers = buildHeaders(format, includeMetadata, credentials.apiKey);
  const requestUrl = `${JINA_READER_BASE}/${encodeURIComponent(url)}`;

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
      return fail(response.status, msg);
    }

    const page = await readPage(response, format);
    const blocked = describeBlockedJinaPage(page);
    if (blocked) return fail(422, blocked);

    return { success: true, data: toFetchResponse(url, page, format, includeMetadata) };
  } catch (err: unknown) {
    return toErrorResult(err);
  } finally {
    clearTimeout(timeoutId);
  }
}

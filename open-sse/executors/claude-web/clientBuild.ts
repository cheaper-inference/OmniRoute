/**
 * The claude.ai web client stamps every API request with the build it was
 * loaded from: `anthropic-client-sha` and `anthropic-client-build` come from
 * the `data-git-hash` and `data-build-timestamp` attributes of the page's
 * `<html>` element, and fall back to "unknown" when they are missing. This
 * module reads them from the page the way a browser tab gets them, and keeps
 * them for a while, as a tab that stays open does.
 */
import type { TlsFetchOptions, TlsFetchResult } from "../../services/claudeTlsClient.ts";

export interface ClaudeWebClientBuild {
  sha: string;
  build: string;
}

export interface ClaudeWebClientBuildRequest {
  cookieHeader: string;
  headers: Record<string, string>;
  /** Stops this caller's wait only; the shared page read keeps its own timeout. */
  signal?: AbortSignal | null;
}

export type ResolveClaudeWebClientBuild = (
  request: ClaudeWebClientBuildRequest
) => Promise<ClaudeWebClientBuild>;

type PageFetch = (url: string, options: TlsFetchOptions) => Promise<TlsFetchResult>;

export const UNKNOWN_CLAUDE_WEB_CLIENT_BUILD: ClaudeWebClientBuild = Object.freeze({
  sha: "unknown",
  build: "unknown",
});

const CLAUDE_WEB_PAGE_URL = "https://claude.ai/new";
const FRESH_FOR_MS = 30 * 60 * 1000;
const RETRY_AFTER_FAILURE_MS = 5 * 60 * 1000;
const PAGE_TIMEOUT_MS = 10_000;
const HTML_TAG_PATTERN = /<html\b[^>]{0,4000}>/i;
const GIT_HASH_PATTERN = /\bdata-git-hash="([0-9a-f]{40})"/;
const BUILD_TIMESTAMP_PATTERN = /\bdata-build-timestamp="(\d{1,13})"/;

/** The build stamp of a claude.ai page, or null when the page carries none. */
export function parseClaudeWebClientBuild(html: string): ClaudeWebClientBuild | null {
  const tag = HTML_TAG_PATTERN.exec(html)?.[0];
  if (!tag) return null;
  const sha = GIT_HASH_PATTERN.exec(tag)?.[1];
  const build = BUILD_TIMESTAMP_PATTERN.exec(tag)?.[1];
  return sha && build ? { sha, build } : null;
}

async function loadClaudeWebClientBuild(
  fetchPage: PageFetch,
  request: ClaudeWebClientBuildRequest
): Promise<ClaudeWebClientBuild | null> {
  try {
    const response = await fetchPage(CLAUDE_WEB_PAGE_URL, {
      method: "GET",
      headers: { ...request.headers, Cookie: request.cookieHeader },
      timeoutMs: PAGE_TIMEOUT_MS,
    });
    if (response.status !== 200 || typeof response.text !== "string") return null;
    return parseClaudeWebClientBuild(response.text);
  } catch {
    // A page that cannot be read leaves the stamp as the web client's own fallback.
    return null;
  }
}

/** Wait for the shared read, or give this caller the fallback once its own request is cancelled. */
function waitForClaudeWebClientBuild(
  read: Promise<ClaudeWebClientBuild>,
  signal?: AbortSignal | null
): Promise<ClaudeWebClientBuild> {
  if (!signal) return read;
  if (signal.aborted) return Promise.resolve(UNKNOWN_CLAUDE_WEB_CLIENT_BUILD);
  return new Promise((resolve) => {
    const onAbort = () => resolve(UNKNOWN_CLAUDE_WEB_CLIENT_BUILD);
    signal.addEventListener("abort", onAbort, { once: true });
    void read.then(resolve).finally(() => signal.removeEventListener("abort", onAbort));
  });
}

/**
 * Resolve the build stamp with one shared page read. The first requests wait
 * for it; later requests get the kept stamp at once, and a stale one is
 * refreshed in the background. A caller that cancels stops only its own wait.
 */
export function createClaudeWebClientBuildResolver(
  fetchPage: PageFetch,
  now: () => number = Date.now
): ResolveClaudeWebClientBuild {
  let kept: { value: ClaudeWebClientBuild; refreshAt: number } | null = null;
  let pending: Promise<ClaudeWebClientBuild> | null = null;

  const refresh = (request: ClaudeWebClientBuildRequest): Promise<ClaudeWebClientBuild> => {
    pending ??= loadClaudeWebClientBuild(fetchPage, request)
      .then((loaded) => {
        const value = loaded ?? kept?.value ?? UNKNOWN_CLAUDE_WEB_CLIENT_BUILD;
        kept = { value, refreshAt: now() + (loaded ? FRESH_FOR_MS : RETRY_AFTER_FAILURE_MS) };
        return value;
      })
      .finally(() => {
        pending = null;
      });
    return pending;
  };

  return async (request) => {
    if (!kept) return waitForClaudeWebClientBuild(refresh(request), request.signal);
    if (now() >= kept.refreshAt) void refresh(request);
    return kept.value;
  };
}

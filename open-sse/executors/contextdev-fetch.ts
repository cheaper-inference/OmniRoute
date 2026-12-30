import { parse, type DefaultTreeAdapterMap } from "parse5";
import { z } from "zod";

import { noteKeylessRefusal, remainingWaitMs } from "../handlers/search/keylessBackoff.ts";
import type { WebFetchCredentials, WebFetchFormat, WebFetchResult } from "../handlers/webFetch.ts";
import { buildErrorBody } from "../utils/error.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../utils/proxyFetchTransportSupport.ts";
import { parseAndValidatePublicUrl } from "../utils/remoteMediaFetch.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";

const PROVIDER_ID = "contextdev-search";
const ENDPOINT = "https://api.context.dev/v1/web/scrape";
const MAX_BODY_BYTES = 4 * 1024 * 1024;
const MAX_CHARACTERS = 100_000;

interface ContextdevFetchOptions {
  url: string;
  format: WebFetchFormat;
  depth?: number;
  waitForSelector?: string;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

const outputSchema = z.object({ success: z.literal(true), data: z.string().min(1) });
const envelopeSchema = z.object({
  url: z.string().optional(),
  metadata: z.object({ title: z.string().nullish(), description: z.string().nullish() }).nullish(),
  markdown: z.unknown().optional(),
  html: z.unknown().optional(),
  screenshot: z.unknown().optional(),
});

function fail(status: number, message: string): WebFetchResult {
  return { success: false, status, error: buildErrorBody(status, message).error.message };
}

// The API returns rendered HTML rather than a separate link list. Walk the tree
// iteratively so deeply nested pages cannot exhaust the call stack.
function documentLinks(html: string) {
  const stack: DefaultTreeAdapterMap["node"][] = [parse(html)];
  const hrefs: string[] = [];
  let baseHref: string | undefined;
  while (stack.length) {
    const node = stack.pop();
    if (!node) break;
    if ("childNodes" in node) {
      for (let i = node.childNodes.length - 1; i >= 0; i--) stack.push(node.childNodes[i]);
    }
    if (!("tagName" in node) || !["a", "area", "base"].includes(node.tagName)) continue;
    const href = node.attrs.find((attr) => attr.name === "href")?.value.trim();
    if (node.tagName === "base") baseHref ??= href;
    else if (href && !href.startsWith("#")) hrefs.push(href);
  }
  return { baseHref, hrefs };
}

// The first base[href] applies to the whole document, including earlier links.
// Resolve it without fetching it. Reject private destinations after resolution.
function extractLinks(html: string, pageUrl: string) {
  const { baseHref, hrefs } = documentLinks(html);
  const base = URL.parse(baseHref ?? "", pageUrl) ?? new URL(pageUrl);
  const links = new Set<string>();
  let remaining = MAX_CHARACTERS - 2;
  for (const href of hrefs) {
    const resolved = URL.parse(href, base);
    if (!resolved) continue;
    try {
      const target = parseAndValidatePublicUrl(resolved).href;
      if (links.has(target)) continue;
      remaining -= target.length + 3;
      if (remaining < 0) break;
      links.add(target);
    } catch {
      // Ignore a non-public destination without discarding other links.
    }
  }
  return { links: [...links], truncated: remaining < 0 };
}

function isScreenshot(value: string) {
  const prefix = /^data:image\/(?:png|jpeg|webp);base64,/.exec(value);
  return (
    prefix &&
    value.length > prefix[0].length &&
    z.base64().safeParse(value.slice(prefix[0].length)).success
  );
}

function normalizeFetch(
  payload: unknown,
  { format, url, includeMetadata }: ContextdevFetchOptions
): WebFetchResult {
  const parsed = envelopeSchema.safeParse(payload);
  if (!parsed.success) return fail(502, "Invalid Context.dev scrape response");
  const field = format === "links" ? "html" : format;
  const output = outputSchema.safeParse(parsed.data[field]);
  if (!output.success || !output.data.data.trim()) {
    return fail(502, "Context.dev did not return the requested output");
  }
  const value = output.data.data;
  let content = "";
  let links: string[] = [];
  let screenshotUrl: string | null = null;
  let truncated = false;
  if (format === "links") {
    const pageUrl = parseAndValidatePublicUrl(parsed.data.url ?? url).href;
    ({ links, truncated } = extractLinks(value, pageUrl));
    content = JSON.stringify(links);
  } else if (format === "screenshot") {
    if (!isScreenshot(value)) {
      return fail(502, "Invalid Context.dev screenshot");
    }
    screenshotUrl = value;
  } else {
    content = value.slice(0, MAX_CHARACTERS);
    truncated = content.length < value.length;
  }
  const metadata = parsed.data.metadata;
  return {
    success: true,
    data: {
      provider: "contextdev-search",
      url,
      content,
      links,
      metadata: includeMetadata
        ? {
            title: metadata?.title ?? null,
            description: metadata?.description ?? null,
            ...(truncated ? { truncated: true } : {}),
          }
        : null,
      screenshot_url: screenshotUrl,
    },
  };
}

function validateFetch(
  { url, format, waitForSelector, depth = 0 }: ContextdevFetchOptions,
  key?: string
) {
  if (depth !== 0) return fail(400, "Context.dev scrape supports depth 0 only");
  if (!key && (format === "screenshot" || waitForSelector)) {
    return fail(400, "Context.dev screenshots and selector waits require a Context.dev key");
  }
  try {
    parseAndValidatePublicUrl(url);
  } catch {
    return fail(400, "Context.dev requires a public HTTP(S) URL");
  }

  return null;
}

// Without a key, searches and page reads spend one daily quota, so they share one wait.
function keylessWait(): WebFetchResult | null {
  const waitMs = remainingWaitMs(PROVIDER_ID);
  if (waitMs <= 0) return null;
  return fail(
    429,
    `Context.dev is rate limited without a key; retry in ${Math.ceil(waitMs / 1000)} s`
  );
}

async function refusal(response: Response, key: string | undefined, signal: AbortSignal) {
  if (!key && response.status === 429) {
    const body = await readResponseTextWithinCap(response, MAX_BODY_BYTES, signal).catch(() => "");
    noteKeylessRefusal(PROVIDER_ID, response.headers.get("Retry-After"), body);
  } else {
    void response.body?.cancel().catch(() => {});
  }
  return fail(
    response.status >= 400 ? response.status : 502,
    `Context.dev scrape returned HTTP ${response.status}`
  );
}

export async function contextdevFetch(options: ContextdevFetchOptions): Promise<WebFetchResult> {
  const { url, format, credentials, waitForSelector } = options;
  const key = credentials.apiKey?.trim();
  const refused = validateFetch(options, key) ?? (key ? null : keylessWait());
  if (refused) return refused;

  const signal = AbortSignal.timeout(60_000);
  const init: FetchWithDispatcherOptions = {
    method: "POST",
    redirect: "error",
    signal,
    [PROXY_FETCH_NO_REPLAY]: true,
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify({
      url,
      formats: { [format === "links" ? "html" : format]: true },
      ...(waitForSelector ? { sharedParams: { waitFor: waitForSelector } } : {}),
    }),
  };
  try {
    const response = await fetch(ENDPOINT, init);
    if (!response.ok) return await refusal(response, key, signal);
    const body = await readResponseTextWithinCap(response, MAX_BODY_BYTES, signal);
    return normalizeFetch(JSON.parse(body), options);
  } catch {
    return signal.aborted
      ? fail(504, "Context.dev scrape timed out")
      : fail(502, "Context.dev scrape failed");
  }
}

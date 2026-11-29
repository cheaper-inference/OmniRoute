import { z } from "zod";

import { parseAndValidatePublicUrl } from "@/shared/network/outboundUrlGuard";
import { AIMLAPI_TOOLBOX_URL } from "../config/aimlapiToolbox.ts";
import type { WebFetchCredentials, WebFetchFormat, WebFetchResult } from "../handlers/webFetch.ts";
import { aimlapiCompletedRunSchema, aimlapiToolRequest } from "../utils/aimlapiToolbox.ts";
import { buildErrorBody } from "../utils/error.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";

const MAX_CHARACTERS = 100_000;
const MAX_BODY_BYTES = 4 * 1024 * 1024;
const TIMEOUT_MS = 60_000;

const fetchRunSchema = aimlapiCompletedRunSchema.extend({
  output: z.object({
    markdown: z.string().refine((content) => content.trim().length > 0),
    metadata: z
      .object({ title: z.string().nullish(), description: z.string().nullish() })
      .nullish(),
  }),
});

interface AimlapiFetchOptions {
  url: string;
  format: WebFetchFormat;
  includeMetadata: boolean;
  credentials: WebFetchCredentials;
}

function fail(status: number, message: string): WebFetchResult {
  return { success: false, status, error: buildErrorBody(status, message).error.message };
}

function normalizeFetch(data: unknown, url: string, includeMetadata: boolean): WebFetchResult {
  const run = fetchRunSchema.safeParse(data);
  if (!run.success) return fail(502, "AI/ML API returned no extractable Markdown");
  const { markdown, metadata } = run.data.output;
  return {
    success: true,
    data: {
      provider: "aimlapi",
      url,
      content: markdown.slice(0, MAX_CHARACTERS),
      links: [],
      metadata: includeMetadata
        ? {
            title: metadata?.title ?? null,
            description: metadata?.description ?? null,
            ...(markdown.length > MAX_CHARACTERS ? { truncated: true } : {}),
          }
        : null,
      screenshot_url: null,
    },
  };
}

export async function aimlapiFetch({
  url,
  format,
  includeMetadata,
  credentials,
}: AimlapiFetchOptions): Promise<WebFetchResult> {
  if (format !== "markdown") return fail(400, "AI/ML API Toolbox only supports Markdown");
  if (!credentials.apiKey) return fail(401, "AI/ML API credentials are required");

  try {
    parseAndValidatePublicUrl(url);
  } catch {
    return fail(400, "AI/ML API Toolbox requires a public HTTP(S) URL");
  }

  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const response = await fetch(AIMLAPI_TOOLBOX_URL, {
      ...aimlapiToolRequest("context_dev__web_scrape_markdown", { url }, credentials.apiKey),
      signal,
    });
    if (!response.ok) {
      void response.body?.cancel().catch(() => {});
      const status = response.status >= 400 ? response.status : 502;
      return fail(status, `AI/ML API Toolbox returned HTTP ${response.status}`);
    }
    const data: unknown = JSON.parse(await readResponseTextWithinCap(response, MAX_BODY_BYTES));
    return normalizeFetch(data, url, includeMetadata);
  } catch {
    return signal.aborted
      ? fail(504, "AI/ML API Toolbox request timed out")
      : fail(502, "AI/ML API Toolbox fetch failed");
  }
}

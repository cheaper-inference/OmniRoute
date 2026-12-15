import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import {
  parseAndValidateNonMetadataUrl,
  parseAndValidatePublicUrl,
  parseOutboundUrl,
} from "@/shared/network/outboundUrlGuard";

/**
 * Mirror the outbound URL guard policy for the operator-configured Firecrawl
 * base URL (env-backed paths). When private URLs are allowed the check is off;
 * local-first (default) blocks only cloud-metadata hosts; public-only blocks
 * private/loopback hosts too.
 */
function firecrawlOperatorGuard(): "none" | "block-metadata" | "public-only" {
  const isTrue = (value: string | undefined) =>
    ["1", "true", "yes", "on"].includes(
      String(value ?? "")
        .trim()
        .toLowerCase()
    );
  if (isTrue(process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS)) return "none";
  const legacy = process.env.OUTBOUND_SSRF_GUARD_ENABLED;
  if (
    legacy !== undefined &&
    ["0", "false", "no", "off"].includes(String(legacy).trim().toLowerCase())
  ) {
    return "none";
  }
  const local = process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
  if (local !== undefined && local.trim() !== "" && !isTrue(local)) {
    return "public-only";
  }
  return "block-metadata";
}

function validateFirecrawlOperatorBaseUrl(baseUrl: string): void {
  const mode = firecrawlOperatorGuard();
  if (mode === "none") parseOutboundUrl(baseUrl);
  else if (mode === "block-metadata") parseAndValidateNonMetadataUrl(baseUrl);
  else parseAndValidatePublicUrl(baseUrl);
}

export interface FirecrawlSearchParams {
  query: string;
  searchType: string;
  maxResults: number;
  token?: string;
  baseUrl?: string;
  providerSpecificData?: Record<string, unknown>;
  country?: string;
  language?: string;
  timeRange?: string;
  domainFilter?: string[];
}

export type FirecrawlNormalizedHit = {
  title?: string;
  url?: string;
  snippet?: string;
  published_at?: string | null;
  image_url?: string;
  source_type?: string;
};

type FirecrawlSearchHit = {
  title?: string;
  url?: string;
  link?: string;
  description?: string;
  snippet?: string;
  markdown?: string;
  content?: string;
  date?: string | null;
  published_at?: string | null;
  imageUrl?: string | null;
  metadata?: {
    title?: string;
    sourceURL?: string;
    publishedTime?: string | null;
  };
};

export type FirecrawlSearchEnvelope = {
  data?: {
    web?: FirecrawlSearchHit[];
    news?: FirecrawlSearchHit[];
  };
};

function parseDomainFilter(domainFilter?: string[]): { includes: string[]; excludes: string[] } {
  if (!domainFilter?.length) return { includes: [], excludes: [] };
  const includes = domainFilter.filter((d) => !d.startsWith("-"));
  const excludes = domainFilter.filter((d) => d.startsWith("-")).map((d) => d.slice(1));
  return { includes, excludes };
}

function firecrawlSearchTbs(timeRange?: string): string | undefined {
  if (!timeRange || timeRange === "any") return undefined;
  const map: Record<string, string> = {
    day: "qdr:d",
    week: "qdr:w",
    month: "qdr:m",
    year: "qdr:y",
  };
  return map[timeRange];
}

export function buildFirecrawlSearchRequest(
  config: SearchProviderConfig,
  params: FirecrawlSearchParams
): { url: string; init: RequestInit } {
  const envBase = process.env.FIRECRAWL_BASE_URL?.trim().replace(/\/+$/, "");
  const providerData = params.providerSpecificData as Record<string, unknown> | undefined;
  const callerBase =
    typeof params.baseUrl === "string" && params.baseUrl.trim()
      ? params.baseUrl.trim().replace(/\/+$/, "")
      : undefined;
  const operatorBase =
    typeof providerData?.baseUrl === "string" && providerData.baseUrl.trim()
      ? providerData.baseUrl.trim().replace(/\/+$/, "")
      : undefined;
  const customBase = callerBase ?? operatorBase;
  const rawBase = envBase || customBase;
  // #3049: caller-supplied `params.baseUrl` is untrusted — keep it public-only.
  if (callerBase) {
    parseAndValidatePublicUrl(callerBase);
  } else if (operatorBase) {
    // Stored connection URL is operator config; honor the same outbound URL
    // policy flags as /v1/web/fetch so a self-hosted Firecrawl on a private
    // Docker/LAN host works when the guard allows it.
    validateFirecrawlOperatorBaseUrl(operatorBase);
  }
  const url = rawBase ? `${rawBase}/v2/search` : config.baseUrl;
  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  const source = params.searchType === "news" ? "news" : "web";

  const body: Record<string, unknown> = {
    query: params.query,
    limit: params.maxResults,
    sources: [source],
  };
  if (params.country) body.country = params.country.toLowerCase();
  if (params.language) body.lang = params.language;
  const tbs = firecrawlSearchTbs(params.timeRange);
  if (tbs) body.tbs = tbs;
  if (includes.length) body.includeDomains = includes.map((d) => d.toLowerCase());
  if (excludes.length) body.excludeDomains = excludes.map((d) => d.toLowerCase());

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (params.token) {
    headers.Authorization = `Bearer ${params.token}`;
  }

  return {
    url,
    init: {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    },
  };
}

function pickFirecrawlSearchItems(
  data: FirecrawlSearchEnvelope,
  searchType: string
): FirecrawlSearchHit[] {
  const buckets = data?.data;
  if (!buckets || Array.isArray(buckets)) return [];
  const items = searchType === "news" ? buckets.news : buckets.web;
  return Array.isArray(items) ? items : [];
}

export function collectFirecrawlSearchHits(
  data: FirecrawlSearchEnvelope,
  searchType: string
): FirecrawlNormalizedHit[] {
  const isNews = searchType === "news";
  return pickFirecrawlSearchItems(data, searchType).map((item) => ({
    title: item.title || item.metadata?.title || "",
    url: item.url || item.metadata?.sourceURL || item.link || "",
    snippet:
      item.description ||
      item.snippet ||
      item.markdown?.slice(0, 300) ||
      item.content?.slice(0, 300) ||
      "",
    published_at: item.date || item.published_at || item.metadata?.publishedTime || null,
    image_url: item.imageUrl || undefined,
    source_type: isNews ? "news" : undefined,
  }));
}

export function normalizeFirecrawlSearchResponse<T>(
  data: FirecrawlSearchEnvelope,
  searchType: string,
  makeResult: (providerId: string, item: FirecrawlNormalizedHit, idx: number, now: string) => T
): { results: T[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const results = collectFirecrawlSearchHits(data, searchType).map((item, idx) =>
    makeResult("firecrawl", item, idx, now)
  );
  return { results, totalResults: results.length };
}

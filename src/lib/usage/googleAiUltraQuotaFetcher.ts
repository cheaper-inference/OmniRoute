/**
 * googleAiUltraQuotaFetcher.ts — Google AI Ultra monthly allowance fetcher.
 *
 * Mirrors the Hermes google plugin 1.1.0 `usage.py`: one pooled monthly
 * allowance per Google login, read with a plain Bearer GET on
 *
 *   GET https://generativelanguage.googleapis.com/v1alpha:getUsagePerUserQuota
 *     -> { remainingPercentage, resetTime, modelUsages: [{ modelId, usedPercentage }] }
 *
 * (the inference transport — DPoP interactions — is not used). Mapping:
 * percentUsed = 100 - remainingPercentage, one "monthly" window, resetAt from
 * resetTime; per-model shares ride along for display only.
 *
 * Fail-open like every quota fetcher: null on any transport/shape failure, so
 * quota tracking never blocks routing. Cache: 120s (the plugin's own TTL).
 *
 * Registration: call registerGoogleAiUltraQuotaFetcher() once at server startup.
 */
import {
  registerQuotaCacheInvalidator,
  registerQuotaFetcher,
  type QuotaInfo,
} from "@omniroute/open-sse/services/quotaPreflight.ts";
import { registerMonitorFetcher } from "@omniroute/open-sse/services/quotaMonitor.ts";
import { throttleQuotaFetch } from "@omniroute/open-sse/services/quotaFetchThrottle.ts";
import { parseTokenExpiryMs } from "@omniroute/open-sse/utils/tokenExpiry.ts";

export const ULTRA_USAGE_URL =
  "https://generativelanguage.googleapis.com/v1alpha:getUsagePerUserQuota";
const CACHE_TTL_MS = 120_000;

export interface GoogleAiUltraQuota extends QuotaInfo {
  /** Per-model used percentages, display only. */
  modelShares?: { model: string; percentUsed: number }[];
}

interface CacheEntry {
  quota: GoogleAiUltraQuota;
  fetchedAt: number;
}

const quotaCache = new Map<string, CacheEntry>();
const _cacheCleanup = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of quotaCache) {
    if (now - entry.fetchedAt > CACHE_TTL_MS * 5) quotaCache.delete(key);
  }
}, 5 * 60_000);
if (typeof _cacheCleanup === "object" && "unref" in _cacheCleanup) {
  (_cacheCleanup as { unref?: () => void }).unref?.();
}

function toRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function percent(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return Math.round(Math.min(100, Math.max(0, value)) * 10) / 10;
}

export function parseGoogleAiUltraUsageResponse(data: unknown): GoogleAiUltraQuota | null {
  const obj = toRecord(data);
  const remaining = percent(obj.remainingPercentage);
  if (remaining === null) return null;
  const used = Math.round((100 - remaining) * 10) / 10;
  const resetAt = typeof obj.resetTime === "string" ? obj.resetTime : null;
  const window = { percentUsed: used, resetAt };
  const modelShares: { model: string; percentUsed: number }[] = [];
  if (used > 0 && Array.isArray(obj.modelUsages)) {
    for (const item of obj.modelUsages) {
      const share = percent(toRecord(item).usedPercentage);
      const model = toRecord(item).modelId;
      if (typeof model === "string" && model && share !== null) {
        modelShares.push({ model, percentUsed: share });
      }
    }
  }
  modelShares.sort((a, b) => b.percentUsed - a.percentUsed);
  return {
    used,
    total: 100,
    percentUsed: used,
    resetAt,
    windows: { monthly: window },
    windowMonthly: window,
    ...(modelShares.length > 0 ? { modelShares } : {}),
  };
}

type UsageCredentials = {
  connectionId: string;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: unknown;
  providerSpecificData: Record<string, unknown>;
};

type UsageDependencies = {
  loadConnection: (connectionId: string) => Promise<Record<string, unknown> | null>;
  refresh: (credentials: UsageCredentials) => Promise<string | null>;
  request: (accessToken: string) => Promise<Response>;
};

const usageDependencies: UsageDependencies = {
  async loadConnection(connectionId) {
    const { getProviderConnectionById } = await import("../db/providers");
    return (await getProviderConnectionById(connectionId)) as Record<string, unknown> | null;
  },
  async refresh(credentials) {
    const { getAccessToken } = await import("@omniroute/open-sse/services/tokenRefresh.ts");
    const { updateProviderCredentials } = await import("../../sse/services/tokenRefresh");
    const token = (await getAccessToken(
      "google-ai-ultra-hermes",
      credentials,
      null,
      null,
      async (result) => {
        await updateProviderCredentials(
          credentials.connectionId,
          result as Record<string, unknown>
        );
      }
    )) as { accessToken?: string } | string | null;
    return (typeof token === "string" ? token : token?.accessToken) || null;
  },
  async request(accessToken) {
    await throttleQuotaFetch();
    return fetch(ULTRA_USAGE_URL, {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}`, "User-Agent": "Hermes-Agent" },
      signal: AbortSignal.timeout(8_000),
    });
  },
};

const QUOTA_REFRESH_LEAD_MS = 60_000;

async function requestUsage(
  connectionId: string,
  deps: UsageDependencies
): Promise<GoogleAiUltraQuota | null> {
  const row = await deps.loadConnection(connectionId);
  if (!row) return null;
  const credentials: UsageCredentials = {
    connectionId,
    accessToken: typeof row.accessToken === "string" ? row.accessToken : null,
    refreshToken: typeof row.refreshToken === "string" ? row.refreshToken : null,
    expiresAt: row.expiresAt,
    providerSpecificData: toRecord(row.providerSpecificData),
  };
  const expiresAt = parseTokenExpiryMs(credentials.expiresAt);
  const refreshBeforeRead =
    !credentials.accessToken || (expiresAt > 0 && expiresAt <= Date.now() + QUOTA_REFRESH_LEAD_MS);
  const token = refreshBeforeRead
    ? credentials.refreshToken && (await deps.refresh(credentials))
    : credentials.accessToken;
  if (!token) return null;

  let response = await deps.request(token);
  // A poll can rotate once, not once proactively and again immediately on 401.
  if (response.status === 401 && !refreshBeforeRead && credentials.refreshToken) {
    const refreshed = await deps.refresh({ ...credentials, expiresAt: 0 });
    if (!refreshed) return null;
    response = await deps.request(refreshed);
  }
  if (!response.ok) return null;
  return parseGoogleAiUltraUsageResponse(await response.json());
}

export async function fetchGoogleAiUltraQuota(
  connectionId: string,
  _connection?: Record<string, unknown>,
  deps: UsageDependencies = usageDependencies
): Promise<QuotaInfo | null> {
  const cached = quotaCache.get(connectionId);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) return cached.quota;
  try {
    const quota = (await requestUsage(connectionId, deps)) ?? null;
    if (!quota) return null;
    quotaCache.set(connectionId, { quota, fetchedAt: Date.now() });
    return quota;
  } catch {
    return null;
  }
}

export function invalidateGoogleAiUltraQuotaCache(connectionId: string): void {
  quotaCache.delete(connectionId);
}

export function registerGoogleAiUltraQuotaFetcher(): void {
  registerQuotaFetcher("google-ai-ultra-hermes", fetchGoogleAiUltraQuota);
  registerQuotaCacheInvalidator("google-ai-ultra-hermes", invalidateGoogleAiUltraQuotaCache);
  registerMonitorFetcher("google-ai-ultra-hermes", fetchGoogleAiUltraQuota);
}

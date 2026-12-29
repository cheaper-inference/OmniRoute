/**
 * Read-only aggregates over `usage_history` for the unpriced-usage admin report
 * (#12341). Pricing decisions stay in `src/lib/usage/unpricedUsage.ts`; this
 * module only owns the SQL.
 *
 * A key counts as "limited" only when enforcement can actually block it: the
 * per-key USD limit is enabled AND at least one positive daily/weekly/5-hour limit is
 * configured (mirrors `normalizeLimitUsd` in `apiKeyUsageLimits.ts`).
 */
import { runReadQuery } from "./readQueryOffThread";

export interface UsageModelGroupRow {
  provider: string;
  model: string;
  requests: number;
  unpricedUnitRequests: number;
  apiKeys: number;
  limitedApiKeys: number;
  lastSeenAt: string | null;
}

/**
 * Successful usage since `sinceIso`, grouped by lower-cased provider/model (same keys enforcement groups by).
 * Rows with a provider-reported cost or catalogue snapshot never need
 * a pricing row, so — like enforcement in `apiKeyUsageLimits.ts` — they are left out.
 */
export async function getSuccessfulUsageModelGroupsSince(
  sinceIso: string
): Promise<UsageModelGroupRow[]> {
  const rows = await runReadQuery<Record<string, unknown>>("usageModelGroups", { sinceIso });

  return rows.flatMap((row) => {
    const provider = typeof row.provider === "string" ? row.provider : "";
    const model = typeof row.model === "string" ? row.model : "";
    if (!provider || !model) return [];
    return [
      {
        provider,
        model,
        requests: Number(row.requests) || 0,
        unpricedUnitRequests: Number(row.unpricedUnitRequests) || 0,
        apiKeys: Number(row.apiKeys) || 0,
        limitedApiKeys: Number(row.limitedApiKeys) || 0,
        lastSeenAt: typeof row.lastSeenAt === "string" ? row.lastSeenAt : null,
      },
    ];
  });
}

/** Distinct limited API keys with successful usage of any of `labels` (`provider/model`, lower-case) since `sinceIso`. */
export async function countLimitedApiKeysUsingModelsSince(
  sinceIso: string,
  labels: string[]
): Promise<number> {
  if (labels.length === 0) return 0;
  const [row] = await runReadQuery<{ affected?: number }>("limitedApiKeysUsingModels", {
    sinceIso,
    labels: JSON.stringify(labels),
  });
  return Number(row?.affected) || 0;
}

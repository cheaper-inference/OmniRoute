import { getQuotaCache } from "@/domain/quotaCache";
import { shouldSkipIdleAntigravityPoll } from "@/domain/antigravityQuotaPollGate";
import { getLastServedRequestAt } from "@/lib/db/connectionLocalUsage";

/**
 * The scheduled provider-limits sweep leaves an idle Antigravity connection alone (see
 * shouldSkipIdleAntigravityPoll); a manual sync reads every connection.
 */
export const skipsIdleSweep = (
  connection: { id: string; provider?: string | null; lastUsedAt?: string | null },
  source: string
): boolean =>
  source === "scheduled" &&
  shouldSkipIdleAntigravityPoll(connection, getQuotaCache(connection.id), Date.now(), () =>
    getLastServedRequestAt(connection.id)
  );

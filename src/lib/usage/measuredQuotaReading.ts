import {
  antigravityRemainingPercentage,
  finitePercentUsed,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { toRecord } from "@omniroute/open-sse/services/usage/scalars.ts";
import { isCompleteUsageReading } from "./usageReading";

function isMeasuredRow([key, raw]: [string, unknown]): boolean {
  const row = toRecord(raw);
  if (key !== "credits") return key !== "models" && antigravityRemainingPercentage(row) !== null;
  if (row.fromCache === true || row.quotaSource === "localUsageHistory") return false;
  const balance = finitePercentUsed(row.remaining);
  return balance !== null && balance >= 0;
}

/** A quota map can contain placeholders even when no window was measured. */
export function hasMeasuredQuotaReading(value: unknown): boolean {
  const usage = toRecord(value);
  if (usage._stale === true) return false;
  const quotas = Object.entries(toRecord(usage.quotas));
  if (!usage.error && isCompleteUsageReading(usage) && quotas.length === 0) return true;
  return (
    quotas.some(isMeasuredRow) || Object.entries(toRecord(usage.modelQuotas)).some(isMeasuredRow)
  );
}

import { getDbInstance } from "../core";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import type { QuotaPreflightPolicy } from "@/sse/services/quotaPreflightPolicy";

/**
 * Synchronously read the persisted `quotaPreflight` resilience policy for DB-layer
 * recovery paths (e.g. Codex scope observation and snapshot headroom checks) that
 * execute inside synchronous SQLite transactions.
 *
 * Returns `null` if the DB read or JSON parse fails so callers fail closed instead
 * of evaluating against factory defaults when the operator's saved policy is unknown.
 */
export function readQuotaPreflightPolicySync(): QuotaPreflightPolicy | null {
  try {
    const db = getDbInstance();
    const row = db
      .prepare(
        "SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'resilienceSettings'"
      )
      .get() as { value?: string } | undefined;
    if (!row?.value) {
      return resolveResilienceSettings(null).quotaPreflight;
    }
    const parsed = JSON.parse(row.value);
    return resolveResilienceSettings({ resilienceSettings: parsed }).quotaPreflight;
  } catch {
    return null;
  }
}

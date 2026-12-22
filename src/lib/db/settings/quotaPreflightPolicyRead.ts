import { getDbInstance } from "../core";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import type { QuotaPreflightPolicy } from "@/sse/services/quotaPreflightPolicy";

/** Read persisted `quotaPreflight` policy synchronously; returns `null` on read/parse error (fail-closed). */
export function readQuotaPreflightPolicySync(): QuotaPreflightPolicy | null {
  try {
    const row = getDbInstance()
      .prepare(
        "SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'resilienceSettings'"
      )
      .get() as { value?: string } | undefined;
    if (!row?.value) return resolveResilienceSettings(null).quotaPreflight;
    return resolveResilienceSettings({ resilienceSettings: JSON.parse(row.value) }).quotaPreflight;
  } catch {
    return null;
  }
}

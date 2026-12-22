import {
  CODEX_SPARK_MODEL_ID,
  CODEX_SPARK_QUOTA_SESSION,
  CODEX_SPARK_QUOTA_WEEKLY,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import { filterCodexQuotaWindows } from "@omniroute/open-sse/services/codexQuotaWindowPolicy.ts";
import { isCodexQuotaFilteringDisabled } from "@/lib/providers/codexQuotaFiltering";
import { hasCodexPaidCredits, isCodexPaidCreditsEnabled } from "@/lib/providers/codexPaidCredits";
import {
  resolveMinRemainingPercent,
  shouldApplyQuotaCutoff,
  type QuotaPreflightPolicy,
} from "@/sse/services/quotaPreflightPolicy";

export interface CodexPreflightWindowReading {
  name: string;
  remainingPercentage: number;
}

export function isCodexPreflightScopeRecovered(
  scope: "codex" | "spark",
  windows: readonly CodexPreflightWindowReading[],
  connection: {
    providerSpecificData?: Record<string, unknown> | null;
    quotaWindowThresholds?: Record<string, number> | null;
  },
  paidCredits: unknown,
  policy: QuotaPreflightPolicy,
  requireCompleteScope = false
): boolean {
  const byName = Object.fromEntries(windows.map((entry) => [entry.name, entry]));
  if (requireCompleteScope) {
    const scopeKeys: Record<string, boolean> =
      scope === "spark"
        ? { [CODEX_SPARK_QUOTA_SESSION]: true, [CODEX_SPARK_QUOTA_WEEKLY]: true }
        : { session: true, weekly: true };
    if (
      Object.keys(filterCodexQuotaWindows(scopeKeys, connection.providerSpecificData)).some(
        (key) => !Object.hasOwn(byName, key)
      )
    ) {
      return false;
    }
  }
  const active = Object.values(filterCodexQuotaWindows(byName, connection.providerSpecificData));
  if (active.length === 0) return true;
  if (isCodexQuotaFilteringDisabled("codex", connection.providerSpecificData)) return true;
  const scopeModel = scope === "spark" ? CODEX_SPARK_MODEL_ID : "gpt-5.4";
  if (
    isCodexPaidCreditsEnabled("codex", connection.providerSpecificData, scopeModel) &&
    hasCodexPaidCredits(paidCredits as Parameters<typeof hasCodexPaidCredits>[0])
  ) {
    return true;
  }
  const cutoffEnabled = shouldApplyQuotaCutoff("codex", connection, policy, scopeModel);
  return active.every(({ name, remainingPercentage }) => {
    if (!Number.isFinite(remainingPercentage)) return false;
    const min = cutoffEnabled ? resolveMinRemainingPercent("codex", connection, policy, name) : 0;
    return remainingPercentage > min + 1e-9;
  });
}

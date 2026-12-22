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

const REMAINING_PERCENT_EPSILON = 1e-9;

export interface CodexPreflightWindowReading {
  name: string;
  remainingPercentage: number;
}

export interface CodexPreflightConnectionShape {
  providerSpecificData?: Record<string, unknown> | null;
  quotaWindowThresholds?: Record<string, number> | null;
}

function requiredScopeWindowNames(
  scope: "codex" | "spark",
  providerSpecificData: unknown
): string[] {
  const candidates: Record<string, boolean> =
    scope === "spark"
      ? { [CODEX_SPARK_QUOTA_SESSION]: true, [CODEX_SPARK_QUOTA_WEEKLY]: true }
      : { session: true, weekly: true };
  return Object.keys(filterCodexQuotaWindows(candidates, providerSpecificData));
}

/**
 * True when fresh non-stale Codex scope readings prove every active window in
 * `scope` is back above its effective preflight cutoff (or preflight filtering
 * is disabled / covered by paid credits).
 *
 * When `options.requireCompleteScope` is true (e.g. per-window snapshot writes),
 * every enabled window for `scope` (session + weekly per `codexLimitPolicy`) must
 * be present in `windows` so writing the first window cannot prematurely clear a
 * lock caused by the second window.
 */
export function isCodexPreflightScopeRecovered(
  scope: "codex" | "spark",
  windows: readonly CodexPreflightWindowReading[],
  connection: CodexPreflightConnectionShape,
  paidCredits: unknown,
  policy: QuotaPreflightPolicy,
  options?: { requireCompleteScope?: boolean }
): boolean {
  const windowRecord = Object.fromEntries(windows.map((entry) => [entry.name, entry]));
  if (options?.requireCompleteScope) {
    const required = requiredScopeWindowNames(scope, connection.providerSpecificData);
    if (required.some((key) => !Object.hasOwn(windowRecord, key))) {
      return false;
    }
  }
  const activeEntries = Object.values(
    filterCodexQuotaWindows(windowRecord, connection.providerSpecificData)
  );
  if (activeEntries.length === 0) return true;

  if (isCodexQuotaFilteringDisabled("codex", connection.providerSpecificData)) return true;

  const scopeModel = scope === "spark" ? CODEX_SPARK_MODEL_ID : "gpt-5.4";
  if (
    isCodexPaidCreditsEnabled("codex", connection.providerSpecificData, scopeModel) &&
    hasCodexPaidCredits(paidCredits as Parameters<typeof hasCodexPaidCredits>[0])
  ) {
    return true;
  }

  const cutoffEnabled = shouldApplyQuotaCutoff("codex", connection, policy, scopeModel);
  return activeEntries.every(({ name, remainingPercentage }) => {
    if (!Number.isFinite(remainingPercentage)) return false;
    const minRemaining = cutoffEnabled
      ? resolveMinRemainingPercent("codex", connection, policy, name)
      : 0;
    return remainingPercentage > minRemaining + REMAINING_PERCENT_EPSILON;
  });
}

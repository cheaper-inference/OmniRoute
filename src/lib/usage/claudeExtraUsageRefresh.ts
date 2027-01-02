import { fetchLiveProviderLimits } from "@/lib/usage/providerLimits";
import { isClaudeExtraUsageBlockEnabled } from "@/lib/providers/claudeExtraUsage";

/** Decide eligibility before the caller enters its best-effort refresh error handler. */
export function prepareClaudeExtraUsageRefresh(
  provider: string | null | undefined,
  connectionId: string | null | undefined,
  providerSpecificData: unknown
): (() => ReturnType<typeof fetchLiveProviderLimits>) | null {
  if (!connectionId || !isClaudeExtraUsageBlockEnabled(provider, providerSpecificData)) {
    return null;
  }
  return () => fetchLiveProviderLimits(connectionId);
}

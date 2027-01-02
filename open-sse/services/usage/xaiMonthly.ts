import type { UsageQuota } from "./quota.ts";

/** OmniRoute counts routed tokens, but xAI supplies no monthly cap. */
export async function getXaiMonthlyQuota(
  provider: "xai" | "xai-oauth",
  connectionId: string
): Promise<UsageQuota> {
  const { getMonthlyProviderTokensForConnection } = await import("@/lib/usage/usageStats");
  const used = getMonthlyProviderTokensForConnection(provider, connectionId);
  // Older OAuth rows use xao. Only consult them when the canonical total is zero.
  return {
    used:
      provider === "xai-oauth"
        ? used || getMonthlyProviderTokensForConnection("xao", connectionId) || 0
        : used,
    total: 0,
    remaining: 100,
    remainingPercentage: 100,
    resetAt: null,
    unlimited: true,
  };
}

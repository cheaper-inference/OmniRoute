import { NOAUTH_PROVIDERS, OAUTH_PROVIDERS } from "@/shared/constants/providers";
import type { ProviderTier } from "@omniroute/open-sse/services/tierTypes";

type TierBucket = "tier1" | "tier2" | "tier3";

const NOAUTH_IDS = new Set(Object.keys(NOAUTH_PROVIDERS));
const OAUTH_IDS = new Set(Object.keys(OAUTH_PROVIDERS));

/**
 * Maps the routing-level `ProviderTier` (free/cheap/premium) onto this
 * widget's own tier1/tier2/tier3 bucket vocabulary (#7818). The two do not
 * line up 1:1 by name — premium (highest routing priority) is the widget's
 * "Subscription" tier1 bucket, cheap is tier2, free is tier3 — so this stays
 * a local mapping rather than renaming either enum.
 */
const OVERRIDE_TIER_TO_BUCKET: Record<ProviderTier, TierBucket> = {
  premium: "tier1",
  cheap: "tier2",
  free: "tier3",
};

export function classifyConnection(
  providerId: string,
  overrides: Record<string, ProviderTier>
): TierBucket {
  const override = overrides[providerId.toLowerCase()];
  if (override) return OVERRIDE_TIER_TO_BUCKET[override];
  if (NOAUTH_IDS.has(providerId)) return "tier3";
  if (OAUTH_IDS.has(providerId)) return "tier1";
  return "tier2";
}

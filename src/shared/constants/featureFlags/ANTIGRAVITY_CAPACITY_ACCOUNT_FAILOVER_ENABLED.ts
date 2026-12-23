import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED",
  label: "Antigravity Capacity Account Failover",
  description:
    "When Google answers an Antigravity request with 503 MODEL_CAPACITY_EXHAUSTED and another eligible Antigravity account could take it, move the request to that account at once instead of waiting out Google's retry delay on the same account. Off by default: the request waits and retries on the same account, as before.",
  descriptionI18nKey:
    "featureFlags.definitions.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

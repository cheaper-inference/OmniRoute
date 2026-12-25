import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY",
  label: "Antigravity Family Quota Advisory",
  description:
    "Limit automatic Antigravity account exclusion to the requested model's quota. Family session and weekly totals become advisory, and upstream 429 responses still trigger cooldowns. Off by default. When disabled, an exhausted family window can exclude the account.",
  descriptionI18nKey: "featureFlags.definitions.ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

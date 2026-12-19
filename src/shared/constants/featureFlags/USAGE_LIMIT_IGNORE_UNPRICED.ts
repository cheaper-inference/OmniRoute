import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "USAGE_LIMIT_IGNORE_UNPRICED",
  label: "Ignore Unpriced Usage in USD Quotas",
  description:
    "Count usage of models that have no price as $0 in per-key USD usage quotas instead of treating the quota as exceeded. Off by default: an unpriced model or routing alias can hide real spend, so the quota fails closed.",
  descriptionI18nKey: "featureFlagUsageLimitIgnoreUnpricedDescription",
  category: "policies",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

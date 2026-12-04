import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NONSTREAM_USAGE_NULL_TTFT_ENABLED",
  label: "Non-Streaming: Null Time to First Token",
  description:
    "Store a null time to first token for successful non-streaming replies so they are excluded from TTFT averages.",
  descriptionI18nKey: "featureFlagNonstreamUsageNullTtftEnabledDescription",
  type: "boolean",
  defaultValue: "false",
  category: "runtime",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

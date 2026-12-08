import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NONSTREAM_UPSTREAM_FAILURE_BILLED_USAGE_ENABLED",
  label: "Non-Streaming: Upstream Failure Usage",
  description:
    "Include provider-reported billed tokens in usage history for failed non-streaming upstream requests.",
  descriptionI18nKey: "featureFlagNonstreamUpstreamFailureBilledUsageEnabledDescription",
  type: "boolean",
  defaultValue: "false",
  category: "runtime",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

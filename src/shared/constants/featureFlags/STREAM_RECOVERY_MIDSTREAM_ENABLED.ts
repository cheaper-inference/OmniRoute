import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "STREAM_RECOVERY_MIDSTREAM_ENABLED",
  label: "Mid-Stream Continuation",
  description:
    "Allow stream recovery to re-request and stitch a response after bytes have already reached the client.",
  descriptionI18nKey: "featureFlagStreamRecoveryMidstreamEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;

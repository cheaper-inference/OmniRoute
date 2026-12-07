import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "STREAM_READINESS_STALL_RETRY",
  label: "Stream Readiness Stall Retry",
  description:
    "For streaming chat requests, when the first upstream body stalls before producing a usable event, issue one bounded second attempt through the same routing path with the same readiness budget and no account penalty. Off by default: a stalled first body fails the request without a retry.",
  descriptionI18nKey: "featureFlagStreamReadinessStallRetryDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

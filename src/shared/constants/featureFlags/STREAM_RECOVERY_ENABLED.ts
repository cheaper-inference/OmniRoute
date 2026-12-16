import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "STREAM_RECOVERY_ENABLED",
  label: "Stream Recovery",
  description:
    "Enable transparent early retry for truncated upstream SSE streams before any response bytes reach the client.",
  descriptionI18nKey: "featureFlagStreamRecoveryEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

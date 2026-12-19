import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ROTATION_ATTRIBUTION",
  label: "Rotation Attribution Logging",
  description:
    "Opencode rotation records which account served or was skipped (masked ids only, never full account ids) and links proxy log entries to their request, so the operator can tell skipped accounts apart from unused ones. Off by default: no extra log lines, no extra columns written.",
  descriptionI18nKey: "featureFlagRotationAttributionDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

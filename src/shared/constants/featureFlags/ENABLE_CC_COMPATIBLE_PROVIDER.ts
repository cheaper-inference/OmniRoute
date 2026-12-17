import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ENABLE_CC_COMPATIBLE_PROVIDER",
  label: "CC Compatible Provider",
  description: "Enable Claude Code compatible provider mode",
  descriptionI18nKey: "featureFlagEnableCcCompatibleProviderDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

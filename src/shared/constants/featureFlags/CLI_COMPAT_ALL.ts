import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLI_COMPAT_ALL",
  envOnly: true,
  label: "CLI Compat All",
  description: "Enable compatibility mode for all CLI clients",
  descriptionI18nKey: "featureFlagCliCompatAllDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

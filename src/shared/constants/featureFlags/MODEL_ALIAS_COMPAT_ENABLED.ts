import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MODEL_ALIAS_COMPAT_ENABLED",
  envOnly: true,
  label: "Model Alias Compat",
  description: "Enable model alias compatibility layer",
  descriptionI18nKey: "featureFlagModelAliasCompatEnabledDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

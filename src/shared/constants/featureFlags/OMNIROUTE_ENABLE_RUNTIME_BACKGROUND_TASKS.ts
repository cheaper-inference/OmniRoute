import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_ENABLE_RUNTIME_BACKGROUND_TASKS",
  envOnly: true,
  label: "Runtime Background Tasks",
  description: "Enable background task processing at runtime",
  descriptionI18nKey: "featureFlagOmnirouteEnableRuntimeBackgroundTasksDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

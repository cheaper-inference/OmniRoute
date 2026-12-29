import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_DISABLE_BACKGROUND_SERVICES",
  envOnly: true,
  label: "Disable Background Services",
  description: "Disable all background services (quota refresh, sync, etc)",
  descriptionI18nKey: "featureFlagOmnirouteDisableBackgroundServicesDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

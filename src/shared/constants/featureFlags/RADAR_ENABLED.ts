import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RADAR_ENABLED",
  label: "Radar",
  description: "Shows the Radar screens. Downloading data still needs a separate one-click opt-in.",
  descriptionI18nKey: "featureFlagRadarEnabledDescription",
  category: "policies",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

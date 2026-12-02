import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RADAR_ENABLED",
  label: "Radar",
  description:
    "Enable the OmniRoute Radar module (catalog feed screens and sync). Off by default; enabling only unlocks the UI — data sync remains a separate opt-in.",
  descriptionI18nKey: "featureFlagRadarEnabledDescription",
  category: "policies",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

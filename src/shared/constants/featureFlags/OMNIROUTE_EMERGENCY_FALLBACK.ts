import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_EMERGENCY_FALLBACK",
  label: "Emergency Fallback",
  description: "Route budget-exhausted requests to the emergency free fallback provider/model.",
  descriptionI18nKey: "featureFlagOmnirouteEmergencyFallbackDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

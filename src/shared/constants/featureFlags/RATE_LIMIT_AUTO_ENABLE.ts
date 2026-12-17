import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RATE_LIMIT_AUTO_ENABLE",
  envOnly: true,
  label: "Rate Limit Auto-Enable",
  description: "Automatically enable rate limiting based on usage patterns",
  descriptionI18nKey: "featureFlagRateLimitAutoEnableDescription",
  category: "policies",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

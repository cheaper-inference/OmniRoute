import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PII_RESPONSE_SANITIZATION",
  label: "PII Response Sanitization",
  description: "Sanitize PII from provider responses",
  descriptionI18nKey: "featureFlagPiiResponseSanitizationDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

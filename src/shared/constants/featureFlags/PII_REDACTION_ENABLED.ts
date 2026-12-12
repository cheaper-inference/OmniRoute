import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PII_REDACTION_ENABLED",
  label: "PII Redaction",
  description: "Redact personally identifiable information from requests",
  descriptionI18nKey: "featureFlagPiiRedactionEnabledDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PII_RESPONSE_SANITIZATION_MODE",
  label: "PII Response Sanitization Mode",
  description:
    "Mode for PII response sanitization: redact (replace PII), warn (log only), block (reject), off (disable)",
  descriptionI18nKey: "featureFlagPiiResponseSanitizationModeDescription",
  category: "security",
  defaultValue: "redact",
  type: "enum",
  enumValues: ["redact", "warn", "block", "off"],
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

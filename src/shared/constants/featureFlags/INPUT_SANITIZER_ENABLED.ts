import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "INPUT_SANITIZER_ENABLED",
  label: "Input Sanitizer",
  description: "Enable input sanitization for all requests",
  descriptionI18nKey: "featureFlagInputSanitizerEnabledDescription",
  category: "security",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

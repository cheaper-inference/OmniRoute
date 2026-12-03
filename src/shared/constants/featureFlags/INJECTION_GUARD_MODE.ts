import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "INJECTION_GUARD_MODE",
  label: "Injection Guard Mode",
  description: "Set the prompt injection guard mode",
  descriptionI18nKey: "featureFlagInjectionGuardModeDescription",
  category: "security",
  defaultValue: "off",
  type: "enum",
  enumValues: ["off", "warn", "block", "redact"],
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

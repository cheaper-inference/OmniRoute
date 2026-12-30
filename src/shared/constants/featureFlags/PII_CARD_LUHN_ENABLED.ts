import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PII_CARD_LUHN_ENABLED",
  label: "Request Card Luhn Check",
  description:
    "With request PII masking on, mask 16-digit card matches only if they pass the Luhn check. This can leave mistyped card numbers visible.",
  descriptionI18nKey: "featureFlags.definitions.PII_CARD_LUHN_ENABLED.description",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ALLOW_API_KEY_REVEAL",
  label: "API Key Reveal",
  description:
    "Allow authenticated dashboard users to reveal stored API keys instead of only seeing masked values.",
  descriptionI18nKey: "featureFlagAllowApiKeyRevealDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;

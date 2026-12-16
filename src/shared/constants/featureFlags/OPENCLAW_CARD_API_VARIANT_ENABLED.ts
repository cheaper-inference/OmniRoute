import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENCLAW_CARD_API_VARIANT_ENABLED",
  label: "OpenClaw Card API Variant",
  description:
    "Let the OpenClaw card write api anthropic-messages, with a base URL without /v1, for Claude models, so OpenClaw keeps its own prompt-cache layout. The card shows an API selector only while this is on. Off by default: the card always writes openai-completions and a base URL with /v1, exactly as before.",
  descriptionI18nKey: "featureFlags.definitions.OPENCLAW_CARD_API_VARIANT_ENABLED.description",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

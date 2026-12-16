import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "XAI_RESPONSE_LIMIT_HEADERS_ENABLED",
  label: "xAI: Response Limit Headers",
  description:
    "Set x-grok-context-window and x-grok-max-completion-tokens on responses for Grok Build callers (they send x-grok-client-identifier) and on responses served by the xai, xai-oauth or grok-cli providers, from the limits OmniRoute resolved for the model that answered. Grok Build reads both headers on every response to raise its context window and max output and to decide when to compact. A limit the catalog does not know is left out, and a value the upstream already sent is kept. Off by default: neither header is set.",
  descriptionI18nKey: "featureFlags.definitions.XAI_RESPONSE_LIMIT_HEADERS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENROUTER_RESPONSE_CACHE_ENABLED",
  label: "OpenRouter Response Cache",
  description:
    "Send X-OpenRouter-Cache: true on every request to OpenRouter, so OpenRouter serves an identical repeated request from its response cache at no charge for the default 300 s. A cached answer is returned verbatim whatever the temperature, and a tool-call answer is replayed too. A client that sends its own X-OpenRouter-Cache (true or false), -TTL or -Clear header always wins, with the flag on or off. Off by default: OmniRoute adds no cache header; only a client's own header is forwarded.",
  descriptionI18nKey: "featureFlags.definitions.OPENROUTER_RESPONSE_CACHE_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

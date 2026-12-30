import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENROUTER_RESPONSE_CACHE_ENABLED",
  label: "OpenRouter Response Cache",
  description:
    "Send X-OpenRouter-Cache: true on every request to OpenRouter, so OpenRouter serves an identical repeated request from its response cache at no charge for the default 300 s. A client can opt out with X-OpenRouter-Cache: false, and its X-OpenRouter-Cache-TTL and X-OpenRouter-Cache-Clear headers are forwarded. The cache belongs to the OpenRouter API key: two users of the same connection who send the same request get the same stored answer. A cached answer is returned verbatim whatever the temperature, and a tool-call answer is replayed too. Off by default: no cache header is sent, not even the client's own.",
  descriptionI18nKey: "featureFlags.definitions.OPENROUTER_RESPONSE_CACHE_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

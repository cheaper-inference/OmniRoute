import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENROUTER_QWEN_CACHE_MARKERS_ENABLED",
  label: "OpenRouter Qwen Cache Markers",
  description:
    "Keep the client's cache_control markers on qwen/* models routed through OpenRouter, as OmniRoute already does for anthropic/* models. OpenRouter documents explicit caching only for some Qwen models. Qwen caches the system prompt and the conversation tail. OmniRoute adds no marker of its own. Off by default: qwen/* requests on OpenRouter are sent without cache_control. A connection that sets cache.supportsPromptCaching false or cacheControlPassthrough strip is never changed.",
  descriptionI18nKey: "featureFlags.definitions.OPENROUTER_QWEN_CACHE_MARKERS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

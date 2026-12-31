import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENAI_FORMAT_EXPLICIT_CACHE_MARKERS_ENABLED",
  label: "Explicit Cache Markers For OpenAI-Format Targets",
  description:
    "For Bedrock, OpenRouter anthropic/* models and Xiaomi MiMo, which cache only up to explicit cache_control markers, add ephemeral markers to a request that carries none: the last system message, the second-to-last user turn and the last assistant turn with text. Bedrock turns them into Converse cache points. Off by default: no marker is added and requests are unchanged. A body that already has a marker, and a connection with cache.supportsPromptCaching false or cacheControlPassthrough strip, are never changed. DashScope (alibaba, alibaba-cn, qwen-cloud) is not covered; it has its own flag.",
  descriptionI18nKey:
    "featureFlags.definitions.OPENAI_FORMAT_EXPLICIT_CACHE_MARKERS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

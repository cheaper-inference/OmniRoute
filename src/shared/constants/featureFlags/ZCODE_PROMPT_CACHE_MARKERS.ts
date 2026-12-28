import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ZCODE_PROMPT_CACHE_MARKERS",
  label: "GLM Anthropic Transport: Prompt-Cache Markers",
  description:
    "Add prompt-cache markers (cache_control ephemeral, 5m, no ttl field) to requests sent to the glm provider's Z.ai Anthropic endpoint: the last system block, the last tool, the second-to-last user turn and the last assistant turn, at most four. ZCode sends the same kind of markers to that endpoint. Off by default: every marker is removed from glm Anthropic requests, as before. The cache hit rate at Z.ai is not confirmed yet.",
  descriptionI18nKey: "featureFlags.definitions.ZCODE_PROMPT_CACHE_MARKERS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "KIMI_CODING_PROMPT_CACHE_MARKERS",
  label: "Kimi Coding: Prompt-Cache Markers",
  description:
    "Add prompt-cache markers (cache_control ephemeral, 5m, no ttl field) to Claude Messages requests sent to the kimi-coding and kimi-coding-apikey providers: the last system block, the last tool and the last message block, as Kimi Code's own Anthropic client does. Off by default: every marker is removed from these requests, as before. The cache hit rate at Kimi is not confirmed yet.",
  descriptionI18nKey: "featureFlags.definitions.KIMI_CODING_PROMPT_CACHE_MARKERS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

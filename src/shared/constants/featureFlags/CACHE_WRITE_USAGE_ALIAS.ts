import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CACHE_WRITE_USAGE_ALIAS",
  label: "Usage: Cache-Write Alias",
  description:
    "Also report prompt-cache writes under the OpenRouter-style name cache_write_tokens: usage.prompt_tokens_details.cache_write_tokens on Chat Completions and usage.input_tokens_details.cache_write_tokens on Responses, with the same value as cache_creation_tokens, so clients that read only that name (omp, PI, Codex, OpenCode) show cache writes. prompt_tokens does not change; Claude cache writes stay outside it. The zcode provider also reports its written tokens, counted inside prompt_tokens. Off by default: usage objects keep their current keys.",
  descriptionI18nKey: "featureFlags.definitions.CACHE_WRITE_USAGE_ALIAS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

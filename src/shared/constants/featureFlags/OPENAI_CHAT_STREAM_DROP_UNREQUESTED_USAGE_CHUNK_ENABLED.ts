import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENAI_CHAT_STREAM_DROP_UNREQUESTED_USAGE_CHUNK_ENABLED",
  label: "Chat Completions: Drop Unrequested Usage Chunks",
  description:
    "In Chat Completions passthrough streams, omit the final usage-only chunk unless the client sets stream_options.include_usage to true. The router still requests usage from the provider for accounting.",
  descriptionI18nKey: "featureFlagOpenaiChatStreamDropUnrequestedUsageChunkEnabledDescription",
  type: "boolean",
  defaultValue: "false",
  category: "runtime",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

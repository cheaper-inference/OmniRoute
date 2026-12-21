import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_NONSTREAM_EXTRA_USAGE_BACKGROUND_SYNC_ENABLED",
  label: "Claude Non-Streaming: Background Extra-Usage Sync",
  description: "Sync Claude extra-usage state in the background for non-streaming replies.",
  descriptionI18nKey: "featureFlagClaudeNonstreamExtraUsageBackgroundSyncEnabledDescription",
  type: "boolean",
  defaultValue: "false",
  category: "runtime",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

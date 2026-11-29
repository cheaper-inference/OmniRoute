import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_CODE_LOCAL_SUGGESTION_ENABLED",
  label: "Claude Code: Local Suggestion-Mode Replies",
  description:
    "Answer Claude Code's next-prompt suggestion request (the last user message opens a text block with [SUGGESTION MODE:) locally with an empty reply, without calling the provider. Applies only to requests from the claude-cli client. Off by default because the current client request format has not been confirmed against a live capture.",
  descriptionI18nKey: "featureFlagClaudeCodeLocalSuggestionDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

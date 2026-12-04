import type { FeatureFlagDefinition } from "../featureFlagTypes";

// Notes carried over from the module that defined this flag,
// src/shared/constants/featureFlagDefinitionsClaudeCodeMeta.ts:
/**
 * Default-off flags for the local replies to Claude Code helper requests
 * (open-sse/utils/claudeCodeMetaRequests.ts::detectClaudeCodeMetaReply, wired in
 * open-sse/utils/bypassHandler.ts). Spread at the end of FEATURE_FLAG_DEFINITIONS;
 * kept apart only because featureFlagDefinitions.ts is at its file-size cap.
 */
/** Every flag here is a restart-free boolean in the cli category that ships off. */
export default {
  key: "CLAUDE_CODE_LOCAL_SUGGESTION_ENABLED",
  label: "Claude Code: Local Suggestion-Mode Replies",
  description:
    "Answer Claude Code's next-prompt suggestion request (the last user message opens a text block with [SUGGESTION MODE:) locally with an empty reply, without calling the provider. Applies only to requests from the claude-cli client. Off by default because the current client request format has not been confirmed against a live capture.",
  descriptionI18nKey: "featureFlagClaudeCodeLocalSuggestionDescription",
  warningLevel: "info",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

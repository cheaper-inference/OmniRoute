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
  key: "CLAUDE_CODE_LOCAL_FILEPATHS_ENABLED",
  label: "Claude Code: Local File-Path Extraction Replies",
  description:
    "Answer Claude Code's file-path extraction request (a single user turn Command: ... Output: ... asking for <filepaths>, no tools declared) locally, without calling the provider, but only for commands understood without reading their output: plain file readers, listings and simple grep. Other commands still go to the provider. Applies only to requests from the claude-cli client. Off by default because the current client request format has not been confirmed against a live capture.",
  descriptionI18nKey: "featureFlagClaudeCodeLocalFilepathsDescription",
  warningLevel: "info",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;

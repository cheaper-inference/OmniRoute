import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_CODE_LOCAL_FILEPATHS_ENABLED",
  label: "Claude Code: Local File-Path Extraction Replies",
  description:
    "Answer Claude Code's file-path extraction request (a single user turn Command: ... Output: ... asking for <filepaths>, no tools declared) locally, without calling the provider, but only for commands understood without reading their output: plain file readers, listings and simple grep. Other commands still go to the provider. Applies only to requests from the claude-cli client. Off by default because the current client request format has not been confirmed against a live capture.",
  descriptionI18nKey: "featureFlagClaudeCodeLocalFilepathsDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

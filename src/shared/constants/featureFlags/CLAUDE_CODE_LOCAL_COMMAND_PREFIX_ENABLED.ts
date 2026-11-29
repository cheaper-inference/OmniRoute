import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_CODE_LOCAL_COMMAND_PREFIX_ENABLED",
  label: "Claude Code: Local Command Prefix Replies",
  description:
    "Answer Claude Code's bash command-prefix classification request (a single user turn with a <policy_spec> and a Command: line, no tools declared) locally with a rule-based prefix, without calling the provider. Applies only to requests from the claude-cli client. The prefix feeds Claude Code's permission prompt, so a wrong prefix can allow more than the user approved. Off by default because the current client request format has not been confirmed against a live capture.",
  descriptionI18nKey: "featureFlagClaudeCodeLocalCommandPrefixDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

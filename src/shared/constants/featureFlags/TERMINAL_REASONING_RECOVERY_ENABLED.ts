import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "TERMINAL_REASONING_RECOVERY_ENABLED",
  label: "Terminal Reasoning Summary Recovery",
  description:
    "Stream reasoning summaries that first appear in the terminal response.completed snapshot of an OpenAI Responses stream, and on Claude-format clients hold reasoning that arrives while tool calls are open until those tool blocks close. Off by default: reasoning seen only in response.completed is not streamed, and Claude clients get thinking deltas as they arrive.",
  descriptionI18nKey: "featureFlagTerminalReasoningRecoveryEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

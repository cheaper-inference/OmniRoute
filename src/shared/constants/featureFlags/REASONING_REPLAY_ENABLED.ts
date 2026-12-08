import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "REASONING_REPLAY_ENABLED",
  label: "Reasoning Replay",
  description:
    "Cache and replay model reasoning across multi-turn conversations. Disable to stop storing and re-injecting reasoning.",
  descriptionI18nKey: "featureFlagReasoningReplayEnabledDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

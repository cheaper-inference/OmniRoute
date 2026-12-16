import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MINIMAX_M31_FORCE_ADAPTIVE_THINKING",
  label: "MiniMax M3.1 Flash Forced Adaptive Thinking",
  description:
    'For MiniMax-M3.1-Flash requests, enforce the model\'s adaptive-only thinking: drop thinking.type "disabled" so the model\'s adaptive default applies, rewrite "enabled" to "adaptive", drop budget_tokens and max_tokens from thinking, and raise reasoning_effort none, off or minimal to low. The request then produces reasoning even when the client asked for none, which adds output tokens, latency and cost. Off by default: the request reaches MiniMax with the thinking and reasoning_effort the client sent (ultra is still clamped to max either way).',
  descriptionI18nKey: "featureFlags.definitions.MINIMAX_M31_FORCE_ADAPTIVE_THINKING.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

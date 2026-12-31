import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GEMINI_SIGNATURE_SENTINEL_ENABLED",
  label: "Gemini: Replay Tool Calls With The Signature Sentinel",
  description:
    "On the direct Gemini API path (not Vertex, not Antigravity), send a historical tool call that has no stored thought signature as a native functionCall carrying Google's documented `skip_thought_signature_validator` sentinel on the first call of each model turn, with its result as a native functionResponse. Gemini CLI, opencode and the Vercel AI SDK do the same when they have no signature. Off by default: such a call is dropped and its result is sent as context text. A real stored signature always wins, and `ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS=0` also switches the sentinel off here.",
  descriptionI18nKey: "featureFlags.definitions.GEMINI_SIGNATURE_SENTINEL_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GEMINI_CONTINUATION_RESEND_ENABLED",
  label: "Gemini 4: Resend With the Continuation Token",
  description:
    "For streamed requests to Gemini 4 models on the gemini and vertex providers: when a response segment reaches its per-request output cap and ends with finishReason CONTINUATION plus a continuationToken, hold that terminal and resend the same request body with the token through the same connection, up to 8 times, so the client receives one answer with one final finish reason. Output token counts add up across segments and the prompt count stays the first segment's. If the token is missing or a resend fails, the original terminal is delivered unchanged. Off by default: the stream frames are byte-for-byte unchanged and nothing is resent.",
  descriptionI18nKey: "featureFlags.definitions.GEMINI_CONTINUATION_RESEND_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

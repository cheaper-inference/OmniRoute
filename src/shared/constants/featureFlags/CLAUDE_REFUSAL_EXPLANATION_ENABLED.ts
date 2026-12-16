import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_REFUSAL_EXPLANATION_ENABLED",
  label: "Claude Refusal Explanation as Assistant Text",
  description:
    "When a Claude reply stops with stop_reason refusal and carries a stop_details.explanation, return that explanation as assistant text in the translated OpenAI response: in a stream, as one content chunk before the content_filter finish; in a non-streaming reply with no text, as the message content. finish_reason stays content_filter. Off by default: a refusal comes back as before, with empty content and finish_reason content_filter.",
  descriptionI18nKey: "featureFlagClaudeRefusalExplanationEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

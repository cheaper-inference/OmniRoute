import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GEMINI_FOLD_USER_AFTER_TOOL_RESULT_ENABLED",
  label: "Gemini 4: Fold User Text Into the Tool Result",
  description:
    "For Gemini 4 models on the OpenAI-to-Gemini request path: when a user message that holds only text directly follows a tool result whose content is a string, append that text to the tool result instead of sending it as a separate part of the same turn. Gemini 4 ends many turns that put user text after a function response with MALFORMED_RESPONSE and an empty reply. Off by default: the request body is unchanged.",
  descriptionI18nKey:
    "featureFlags.definitions.GEMINI_FOLD_USER_AFTER_TOOL_RESULT_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

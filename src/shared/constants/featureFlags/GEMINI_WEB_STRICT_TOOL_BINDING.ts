import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GEMINI_WEB_STRICT_TOOL_BINDING",
  label: "Gemini Web strict tool binding",
  description:
    "Accept a Gemini Web tool call only as a tool envelope on its own line, outside code blocks, carrying the current turn's binding, naming a requested tool, and with arguments that pass the tool's declared JSON Schema. Anything else is returned as plain text. Off: the previous tool-call parser is used. The call id and text fixes apply either way.",
  descriptionI18nKey: "featureFlagGeminiWebStrictToolBindingDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

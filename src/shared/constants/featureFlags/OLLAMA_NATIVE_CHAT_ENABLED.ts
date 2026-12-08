import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OLLAMA_NATIVE_CHAT_ENABLED",
  label: "Ollama: Native Chat API",
  description:
    "Send ollama-local chat requests to Ollama's native /api/chat instead of its OpenAI-compatible /v1/chat/completions, so options.num_ctx is honoured. The value comes from the client's options.num_ctx, else from the model's known context limit (CONTEXT_LENGTH_OLLAMA_LOCAL, a per-model override or the discovered window); with neither, Ollama keeps its own default. Text, tools, tool history and base64 images are mapped; a request that uses anything else (a remote image URL, tool_choice other than auto, response_format, reasoning effort) stays on /v1/chat/completions. Off by default: Ollama's /v1 endpoint ignores num_ctx and truncates a long prompt without an error.",
  descriptionI18nKey: "featureFlags.definitions.OLLAMA_NATIVE_CHAT_ENABLED.description",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

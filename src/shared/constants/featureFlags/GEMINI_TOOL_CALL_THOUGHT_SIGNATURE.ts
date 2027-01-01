import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GEMINI_TOOL_CALL_THOUGHT_SIGNATURE",
  label: "Gemini Tool Calls: Send The Thought Signature To The Client",
  description:
    "Add the thought signature of a Gemini or Antigravity tool call to the OpenAI-format tool call as extra_content.google.thought_signature, streamed and whole, the field the Vercel AI SDK openai-compatible provider reads and sends back. OmniRoute keeps signatures in its own store (one instance, 30 days); with this flag a client can replay one after a restart or on another instance. In signature cache mode bypass or bypass-strict, a valid replayed signature is also read back from extra_content on the next request. Off by default: tool calls carry no extra_content and requests ignore it.",
  descriptionI18nKey: "featureFlags.definitions.GEMINI_TOOL_CALL_THOUGHT_SIGNATURE.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

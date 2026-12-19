import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "VERTEX_ROUTING_HEADER_FORWARD_ENABLED",
  label: "Vertex: Forward Routing Headers",
  description:
    "Forward the client's X-Vertex-AI-LLM-Request-Type and X-Vertex-AI-LLM-Shared-Request-Type headers to Vertex AI calls (Gemini CLI sends them in Vertex mode). They choose the dedicated or flex request tier, which changes how Vertex bills the call. Only a plain token value (letters, digits, dot, dash, underscore, up to 64 characters) is forwarded. Off by default: the headers are not forwarded and the upstream header set is unchanged.",
  descriptionI18nKey: "featureFlags.definitions.VERTEX_ROUTING_HEADER_FORWARD_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;

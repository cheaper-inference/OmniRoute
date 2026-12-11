import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SERVER_OWNED_TOOL_LOOP_ENABLED",
  label: "Server-Owned Tool Loop",
  description:
    "Continue non-streaming server-owned tool calls until the model returns a client-usable response.",
  descriptionI18nKey: "featureFlagServerOwnedToolLoopDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;

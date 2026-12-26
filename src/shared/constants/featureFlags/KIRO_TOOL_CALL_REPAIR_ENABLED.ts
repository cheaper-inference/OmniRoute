import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "KIRO_TOOL_CALL_REPAIR_ENABLED",
  label: "Kiro Tool Call Repair",
  description:
    "Repair a malformed Kiro tool_call wrapper (missing input.name or input.arguments): suppress it and re-send the request once with a corrective instruction instead of ending the turn with invalid_kiro_tool_call. A streaming response is repaired only before any text, reasoning or tool call reaches the client. A non-streaming response holds each attempt back whole, so it is repaired even after text. The retry costs one extra Kiro request; a second failure ends the turn with kiro_tool_call_repair_retry_failed. On by default. Set to false to fail the turn on the first malformed wrapper.",
  descriptionI18nKey: "featureFlagKiroToolCallRepairEnabledDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
